import shutil
import tempfile
import unittest
from pathlib import Path
from xml.etree import ElementTree as ET

from evidence_checks import check_discovery, expected_links, page_bytes


class TestDiscovery(unittest.TestCase):
    def test_home_and_deep_pairs(self):
        site = "https://example.org"
        for route in ("/", "/work/dj-ai/"):
            links = {"en": site + route, "es": site + "/es" + route, "x-default": site + route}
            for prefix in ("", "/es"):
                self.assertEqual(expected_links(site, prefix + route), links)

    def test_script_bytes_exclude_structured_data_and_count_shared_files_once(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            (root / "main.js").write_bytes(b"alert(1)")
            (root / "index.html").write_text(
                '<script type="application/ld+json">{"test":true}</script>'
                '<script type="module">"ñ"</script>'
                '<script src="/main.js"></script><script src="/main.js"></script>', encoding="utf-8")
            self.assertEqual(page_bytes(root, "/")[1], len('"ñ"'.encode()) + len(b"alert(1)"))

    def test_feed_drift_and_extra_page(self):
        from ci_verify import ROOT, ROUTES, SITE_URL

        dist = ROOT / "dist"
        if not dist.is_dir():
            self.skipTest("Run npm run build to exercise the historical feeds")
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp) / "dist"
            shutil.copytree(dist, root)
            self.assertEqual(check_discovery(root, SITE_URL, ROUTES), [])
            (root / "unexpected.html").touch()
            path = root / "es/rss.xml"
            tree = ET.parse(path)
            channel = tree.find("channel")
            channel.remove(channel.find("item"))
            channel.find("item/pubDate").text = "Fri, 01 Jan 2021 00:00:00 GMT"
            tree.write(path, encoding="utf-8")
            issues = check_discovery(root, SITE_URL, ROUTES)
            for reason in ("catalogue", "missing", "date"):
                self.assertTrue(any(reason in issue for issue in issues), issues)
