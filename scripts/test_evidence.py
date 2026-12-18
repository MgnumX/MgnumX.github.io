import shutil
import tempfile
import unittest
from pathlib import Path
from xml.etree import ElementTree as ET

from evidence_checks import check_discovery, expected_links, page_bytes
from offer_checks import Anchors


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

    def test_only_dental_demo_can_be_outside_catalogue(self):
        from ci_verify import ROOT, ROUTES, SITE_URL

        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp) / "dist"
            shutil.copytree(ROOT / "dist", root)
            sample = root / "samples/landing-demo-dental.html"
            valid = sample.read_text(encoding="utf-8")
            self.assertEqual(check_discovery(root, SITE_URL, ROUTES), [])
            extra = sample.parent / "unexpected.html"
            extra.write_text(valid, encoding="utf-8")
            self.assertTrue(any("catalogue" in issue and "/samples/unexpected.html" in issue
                                for issue in check_discovery(root, SITE_URL, ROUTES)))
            extra.unlink()
            for directives in ("index, follow", "noindex", "noindex, nofollow, index"):
                with self.subTest(directives=directives):
                    sample.write_text(f'<meta name="robots" content="{directives}">', encoding="utf-8")
                    self.assertTrue(any("robots" in issue for issue in check_discovery(root, SITE_URL, ROUTES)))
            sample.write_text('<meta name="robots" content="noindex, nofollow">' * 2, encoding="utf-8")
            self.assertTrue(any("robots" in issue for issue in check_discovery(root, SITE_URL, ROUTES)))
            sample.unlink()
            self.assertTrue(any("Missing sample HTML" in issue for issue in check_discovery(root, SITE_URL, ROUTES)))

    def test_dental_demo_simulates_a_booking_without_external_contact(self):
        from ci_verify import ROOT

        html = (ROOT / "dist/samples/landing-demo-dental.html").read_text(encoding="utf-8")
        page = Anchors(html)
        self.assertNotRegex(html, r"(?i)wa\.me|(?:tel|mailto):|<\s*(?:form|script)\b|\b48\s*h(?:oras)?\b")
        self.assertIn('href="#contacto">Simular una cita</a>', html)
        self.assertEqual(page.ids["contacto"], 1)
        self.assertIn("/es/partners/#landing", page.links)
        self.assertIn("no se envía ningún mensaje ni se agenda una cita", html)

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
