import re
import unittest
from pathlib import Path

import yaml


class DeployPolicy(unittest.TestCase):
    def test_permissions_and_event_matrix(self):
        workflow = Path(__file__).resolve().parents[1] / ".github/workflows/deploy.yml"
        spec = yaml.load(workflow.read_text(), Loader=yaml.BaseLoader)
        self.assertEqual(spec["permissions"], {"contents": "read"})
        self.assertEqual(spec["on"]["push"]["branches"], ["main"])
        self.assertEqual(spec["on"]["pull_request"]["branches"], ["main"])
        build = spec["jobs"]["build-and-verify"]
        self.assertNotIn("permissions", build)
        deploy = spec["jobs"]["deploy"]
        self.assertEqual(deploy["permissions"], {"pages": "write", "id-token": "write"})
        self.assertEqual(deploy["environment"]["name"], "github-pages")
        self.assertEqual(deploy["needs"], "build-and-verify")
        steps = build["steps"] + deploy["steps"]
        for step in steps:
            if "uses" in step:
                self.assertRegex(step["uses"], r"^actions/[\w-]+@[0-9a-f]{40}$")
        self.assertRegex(str(steps), r"playwright==\d+\.\d+\.\d+")
        upload, = [s for s in steps if s.get("uses", "").startswith("actions/upload-pages-artifact@")]
        # Constrain the expressions we model. A policy edit must update this table too.
        guard = "github.event_name != 'pull_request' && github.ref == 'refs/heads/main'"
        self.assertEqual(upload["if"], guard)
        self.assertEqual(deploy["if"], guard)
        group = spec["concurrency"]["group"]
        self.assertEqual(group, "pages-${{ github.event.pull_request.number || github.ref }}")
        self.assertEqual(spec["concurrency"]["cancel-in-progress"], "${{ github.event_name == 'pull_request' }}")
        groups = []
        for event, number, ref, publish in [
            ("pull_request", 11, "refs/pull/11/merge", False),
            ("pull_request", 12, "refs/pull/12/merge", False),
            ("push", None, "refs/heads/main", True),
            ("workflow_dispatch", None, "refs/heads/test", False),
            ("workflow_dispatch", None, "refs/heads/main", True),
        ]:
            self.assertEqual(event != "pull_request" and ref == "refs/heads/main", publish)
            groups.append(re.sub(r"\$\{\{.*?}}", str(number or ref), group))
        self.assertEqual(len(set(groups[:3])), 3)
        self.assertEqual(groups[2], groups[4])
