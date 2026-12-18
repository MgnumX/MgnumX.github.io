"""Check the published HTML as a crawler would, without relying on hydration."""
import csv
import json
import re
import unittest
from html.parser import HTMLParser
from urllib.parse import urlsplit
from urllib.robotparser import RobotFileParser

from ci_verify import PERSON_ID, ROOT, ROUTES, SITE_URL, WEBSITE_ID

DIST = ROOT / "dist"


class Page(HTMLParser):
    def __init__(self, route):
        super().__init__()
        self.links = set()
        self.meta = {}
        self.text = []
        self.authors = []
        html = (DIST / route.lstrip("/") / "index.html").read_text()
        self.feed(html)
        self.graph = json.loads(re.search(r'<script type="application/ld\+json"[^>]*>(.*?)</script>', html, re.S)[1])["@graph"]

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "a" and attrs.get("href"):
            self.links.add(attrs["href"])
            if attrs.get("rel") == "author":
                self.authors.append(attrs["href"])
        if tag == "meta":
            self.meta[attrs.get("property", attrs.get("name"))] = attrs.get("content", "")

    def handle_data(self, data):
        if not self.cdata_elem:
            self.text.append(data.strip())


@unittest.skipUnless((DIST / "index.html").exists(), "Build the static site first")
class SearchTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.pages = {path: Page(path) for path in ROUTES}

    def test_robots_and_direct_map(self):
        self.assertEqual((DIST / "sitemap.xml").read_bytes(), (DIST / "sitemap-0.xml").read_bytes())
        robots = RobotFileParser()
        robots.parse((DIST / "robots.txt").read_text().splitlines())
        self.assertEqual(robots.site_maps(), [SITE_URL + "/sitemap.xml"])
        for path, page in self.pages.items():
            directives = {v.strip() for v in page.meta["robots"].split(",")}
            self.assertFalse(directives & {"noindex", "nofollow", "nosnippet", "none"}, path)
            self.assertIn("max-snippet:-1", directives, path)
            for bot in ("Googlebot", "bingbot", "OAI-SearchBot", "PerplexityBot"):
                self.assertTrue(robots.can_fetch(bot, SITE_URL + path), (bot, path))

    def test_static_reachability_and_reading_index(self):
        index = (DIST / "llms.txt").read_text()
        paths = {urlsplit(link).path for link in re.findall(r"\]\((https://mgnumx\.github\.io/[^)]*)\)", index)}
        self.assertEqual(paths, set(ROUTES) | {"/rss.xml", "/es/rss.xml"})
        for root in ("/", "/es/"):
            target = {route for route in ROUTES if route.startswith("/es/") == (root == "/es/")}
            reached = {root}
            for _ in range(2):
                reached |= {urlsplit(link).path for route in reached for link in self.pages[route].links
                            if urlsplit(link).path in target}
            self.assertEqual(reached, target, f"Over two clicks from {root}")

    def test_identity_sources_and_previews(self):
        for path, page in self.pages.items():
            with self.subTest(path=path):
                nodes = {n.get("@type"): n for n in page.graph}
                person, site = nodes["Person"], nodes["WebSite"]
                self.assertEqual(person["@id"], PERSON_ID)
                self.assertEqual(person["url"], SITE_URL + "/about/")
                self.assertEqual(site["@id"], WEBSITE_ID)
                self.assertEqual(site["name"], "MgnumX")
                self.assertEqual(person["name"], page.meta["author"])
                self.assertEqual(page.meta["og:url"], SITE_URL + path)
                image = urlsplit(page.meta["og:image"])
                self.assertEqual(image.netloc, urlsplit(SITE_URL).netloc)
                self.assertTrue((DIST / image.path.lstrip("/")).is_file())
                self.assertTrue(page.meta["og:image:alt"])
                for kind in ("TechArticle", "SoftwareSourceCode", "CreativeWork", "Service"):
                    if kind not in nodes:
                        continue
                    obj = nodes[kind]
                    self.assertEqual(nodes["WebPage"]["mainEntity"]["@id"], obj["@id"])
                    self.assertEqual(obj["provider" if kind == "Service" else "author"]["@id"], PERSON_ID)
                    if kind in ("Service", "CreativeWork"):
                        continue
                    source = obj["citation"] if kind == "TechArticle" else nodes["WebPage"]["citation"]
                    self.assertIn(source, page.links)
                    self.assertRegex(source, r"^https://github.com/MgnumX/[^/]+/blob/[a-f0-9]{40}/")
                    if kind == "TechArticle":
                        self.assertEqual(page.authors, ["/es/about/" if path.startswith("/es/") else "/about/"])
                        self.assertIn(person["name"], page.text)
                        self.assertIn(obj["headline"], page.text)
                        self.assertIn(obj["datePublished"], page.text)
                        self.assertIn(obj["dateModified"], page.text)

    def test_private_family_cases(self):
        expected_dims = {
            "ecolodge-don-felix": ("960", "600"),
            "optimus-fitness-center": ("1600", "2250"),
        }
        for slug, (width, height) in expected_dims.items():
            for prefix in ("", "/es"):
                path = f"{prefix}/work/{slug}/"
                with self.subTest(path=path):
                    self.assertIn(path, self.pages)
                    page = self.pages[path]
                    nodes = {n.get("@type"): n for n in page.graph}
                    self.assertIn("CreativeWork", nodes)
                    self.assertNotIn("SoftwareSourceCode", nodes)
                    work = nodes["CreativeWork"]
                    self.assertEqual(nodes["WebPage"]["mainEntity"]["@id"], work["@id"])
                    self.assertEqual(work["author"]["@id"], PERSON_ID)
                    self.assertNotIn("citation", nodes["WebPage"])
                    self.assertNotIn("citation", work)
                    self.assertNotIn("codeRepository", work)
                    self.assertFalse(any(link.startswith(("file://", "/home/")) for link in page.links))
                    self.assertIn(prefix + "/partners/#landing", page.links)
                    self.assertIn("sin fuente pública." if prefix else "no public source.", " ".join(page.text))
                    self.assertTrue(35 <= len(page.meta["og:title"]) <= 60)
                    self.assertTrue(120 <= len(page.meta["description"]) <= 160)
                    image = urlsplit(page.meta["og:image"]).path
                    self.assertTrue(image.endswith(".webp"))
                    self.assertEqual(page.meta["og:image:width"], width)
                    self.assertEqual(page.meta["og:image:height"], height)
                    small = image.removesuffix(".webp") + "-480.webp"
                    html = (DIST / path.lstrip("/") / "index.html").read_text(encoding="utf-8")
                    self.assertIn(f'srcset="{small} 480w, {image} {width}w"', html)
                    for asset, budget in ((small, 80_000), (image, 200_000)):
                        data = (DIST / asset.lstrip("/")).read_bytes()
                        self.assertEqual(data[:4] + data[8:12], b"RIFFWEBP")
                        self.assertLessEqual(len(data), budget)

    def test_margin_discovery_and_script_isolation(self):
        tools = {"/tools/agency-margin/", "/es/tools/agency-margin/"}
        for path, page in self.pages.items():
            source = (DIST / path.lstrip("/") / "index.html").read_text()
            self.assertEqual("MarginPage.astro_" in source or "save-estimate" in source, path in tools)
        for prefix in ("", "/es"):
            path = prefix + "/tools/agency-margin/"
            for referrer in ("/partners/", "/writing/white-label-landing-page-checklist/"):
                self.assertIn(path, self.pages[prefix + referrer].links)
            page = self.pages[path]
            nodes = {n["@type"]: n for n in page.graph}
            tool = nodes["WebApplication"]
            self.assertEqual(tool["url"], SITE_URL + path)
            self.assertTrue(tool["isAccessibleForFree"])
            self.assertEqual(tool["author"]["@id"], PERSON_ID)
            self.assertEqual(nodes["WebPage"]["mainEntity"]["@id"], tool["@id"])
            for plan in ("landing", "website", "automation-pilot"):
                self.assertIn(prefix + "/partners/#" + plan, page.links)

    def test_reproduce_stock_report(self):
        def rows(name):
            with (DIST / "examples" / name).open(newline="") as file:
                return list(csv.DictReader(file))
        data = rows("inventory.csv")
        result = rows("restock.csv")
        self.assertEqual(len(data), 1240)
        self.assertEqual(len({r["sku"] for r in data}), len(data))
        expected = []
        for row in data:
            stock, threshold = int(row["current_stock"]), int(row["reorder_point"])
            if stock <= threshold:
                expected.append({**row, "reorder_quantity": str(2 * threshold - stock)})
        self.assertEqual(result, sorted(expected, key=lambda r: (int(r["current_stock"]), r["sku"])))
        self.assertEqual(len(result), 31)
        self.assertEqual(sum(int(r["reorder_quantity"]) for r in result), 471)
        self.assertEqual([data[i - 1]["current_stock"] for i in (1, 10, 32)], ["0", "10", "14"])
        for prefix, lang in (("", "en"), ("/es", "es")):
            stock = self.pages[prefix + "/writing/inventory-reorder-csv/"]
            self.assertTrue({"/examples/inventory.csv", "/examples/restock.csv"} <= stock.links)
            self.assertIn("471", " ".join(stock.text))
            self.assertIn("US$500", " ".join(stock.text))
            agency = self.pages[prefix + "/writing/white-label-landing-page-checklist/"]
            self.assertIn(f"/briefs/mgnumx-white-label-brief-{lang}.md", agency.links)
            for token in ("US$250", "US$450", "48 ", "390", "1440"):
                self.assertIn(token, " ".join(agency.text))

    def test_partners_discover_dental_demo_in_both_languages(self):
        self.assertTrue((DIST / "samples" / "landing-demo-dental.html").is_file())
        for path in ("/partners/", "/es/partners/"):
            page = self.pages[path]
            self.assertIn("/samples/landing-demo-dental.html", page.links, path)
            self.assertIn("#handoff", page.links, path)
            self.assertTrue(any(link.startswith("mailto:") for link in page.links), path)
        self.assertNotIn("con vos", (DIST / "es" / "partners" / "index.html").read_text().lower())
