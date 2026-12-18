"""Release checks for the static bilingual catalogue. All browser traffic stays on the preview."""

import gzip
import re
import xml.etree.ElementTree as ET
from datetime import datetime, timezone
from email.utils import format_datetime
from html.parser import HTMLParser
from urllib.parse import urlsplit

from offer_checks import bounds

AUTOMATION = "/services/#business-automation"
DATA = "/services/#data-integration"
ACTIONS = {
    "libreta-barrio-fiado": AUTOMATION,
    "webfactory": "/partners/#landing",
    "international-lead-engine": AUTOMATION,
    "oniro": "/services/#applied-ai",
    "retail-kpi-dashboard": DATA,
    "jobs-es": DATA,
    "scraper-empleos": DATA,
    "dj-ai": "/lab/",
}
NOTES = {
    "inventory-reorder-csv": ("retail-kpi-dashboard", "2026-12-14"),
    "white-label-landing-page-checklist": ("webfactory", "2026-12-14"),
    "salary-guardrails-in-spanish-job-scrapers": ("jobs-es", "2026-10-16"),
    "local-first-pwa-and-resilient-llm-fallback-in-oniro": ("oniro", "2026-11-15"),
    "atomic-cache-invalidation-and-synthetic-testing-in-dj-ai": ("dj-ai", "2026-11-14"),
}
DECEMBER = {"webfactory", "international-lead-engine", "retail-kpi-dashboard"}
PRIVATE_CASE_DATES = {
    "/work/ecolodge-don-felix/": "2026-12-17",
    "/work/optimus-fitness-center/": "2026-12-17",
}
PROOFS = {
    "business-automation": ["/#inventory-demo", "/work/libreta-barrio-fiado/", "/work/international-lead-engine/"],
    "data-integration": ["/work/retail-kpi-dashboard/", "/work/jobs-es/"],
    "applied-ai": ["/work/oniro/"],
}


SAMPLE_DEMO = "samples/landing-demo-dental.html"


class _RobotsMetaParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.contents = []

    def handle_starttag(self, tag, attrs):
        if tag.lower() != "meta":
            return
        props = {k.lower(): (v or "") for k, v in attrs if k}
        if props.get("name", "").strip().lower() == "robots":
            self.contents.append(props.get("content", ""))


def _check_sample_robots(sample, dist):
    if not sample.is_file():
        return [f"Missing sample HTML: {sample.relative_to(dist)}"]
    parser = _RobotsMetaParser()
    parser.feed(sample.read_text(encoding="utf-8"))
    if len(parser.contents) != 1:
        return [f"{sample.relative_to(dist)} must declare a single robots meta"]
    directives = {tok for tok in re.split(r"[,\s]+", parser.contents[0].lower()) if tok}
    if not {"noindex", "nofollow"} <= directives or {"index", "follow"} & directives:
        return [f"{sample.relative_to(dist)} robots meta must require noindex, nofollow without index/follow"]
    return []


def expected_links(site, route):
    path = route[3:] if route.startswith("/es/") else route
    return {"en": site + path, "es": site + "/es" + path, "x-default": site + path}


def check_discovery(dist, site, routes):
    errors = []
    sample = dist / SAMPLE_DEMO
    built = ["/" + path.relative_to(dist).as_posix().removesuffix("index.html")
             for path in dist.rglob("*.html") if path not in (dist / "404.html", sample)]
    if sorted(built) != sorted(routes):
        errors.append(f"Static HTML and catalogue differ: {set(built) ^ set(routes)}")
    errors.extend(_check_sample_robots(sample, dist))
    index = ET.parse(dist / "sitemap-index.xml")
    if [node.text for node in index.findall(".//{*}loc")] != [site + "/sitemap-0.xml"]:
        errors.append("Unexpected sitemap index")
    # Preserve historical GUIDs and publication dates even if the presentation order changes.
    history = {f"/work/{slug}/": "2026-12-11" if slug in DECEMBER else "2026-11-28" for slug in ACTIONS}
    history.update({f"/writing/{slug}/": date for slug, (_, date) in NOTES.items()})
    history.update(PRIVATE_CASE_DATES)
    for lang, root in (("en", dist), ("es", dist / "es")):
        channel = ET.parse(root / "rss.xml").find("channel")
        base = site + ("/es" if lang == "es" else "")
        if channel.findtext("language") != lang or channel.findtext("link") != base + "/":
            errors.append(f"{lang} RSS channel context")
        atom = channel.find("{http://www.w3.org/2005/Atom}link")
        if atom is None or atom.get("href") != base + "/rss.xml" or atom.get("rel") != "self":
            errors.append(f"{lang} RSS self link")
        expected = {base + path: format_datetime(datetime.fromisoformat(date).replace(tzinfo=timezone.utc),
                                                  usegmt=True) for path, date in history.items()}
        items = channel.findall("item")
        if sorted(item.findtext("link", "") for item in items) != sorted(expected):
            errors.append(f"{lang} RSS missing, extra or duplicate entry")
        for item in items:
            link = item.findtext("link")
            if (item.findtext("guid") != link or item.findtext("pubDate") != expected.get(link)
                    or not item.findtext("title") or not item.findtext("description")):
                errors.append(f"{lang} RSS GUID, date or copy mismatch: {link}")
    return errors


def page_bytes(dist, route):
    html = (dist / route.strip("/") / "index.html").read_bytes()
    scripts = re.findall(rb"<script\b([^>]*)>(.*?)</script>", html, re.S | re.I)
    external = set()
    inline = 0
    for attrs, code in scripts:
        if b"application/ld+json" in attrs:
            continue
        src = re.search(rb"""\bsrc=["']([^"']+)["']""", attrs)
        if src:
            path = urlsplit(src[1].decode())
            if path.netloc or not path.path.startswith("/"):
                raise ValueError(f"Unexpected script URL {path}")
            external.add(dist / path.path[1:])
        else:
            inline += len(code)
    return len(gzip.compress(html, compresslevel=9, mtime=0)), inline + sum(p.stat().st_size for p in external)


def check_sizes(dist):
    errors = []
    for route in ("/", "/es/", "/partners/", "/es/partners/"):
        html, js = page_bytes(dist, route)
        print(f"{route} HTML gzip={html} B executable JS={js} B")
        if html > 16 * 1024 or js > 10 * 1024:
            errors.append(f"{route} page budget exceeded: {html} B gzip, {js} B JS")
    return errors


def check_evidence(page, route):
    errors = []
    prefix = "/es" if route.startswith("/es/") else ""
    path = route[len(prefix):]
    slug = path.rstrip("/").split("/")[-1]

    def links(selector, expected):
        actual = page.locator(selector).evaluate_all(
            "nodes => nodes.map(n => n.target || !n.innerText.trim() ? null : n.getAttribute('href'))")
        if actual != [prefix + href for href in expected]:
            errors.append(f"{route} wrong context for {selector}: {actual}")

    if path in ("/", "/services/"):
        for service, proofs in PROOFS.items():
            links(f'[data-proof="{service}"] a', proofs)
    elif path == "/partners/":
        sample = page.locator("#handoff")
        if (page.locator('#landing a[href="#handoff"]').count() != 1 or sample.locator("li").count() != 3
                or sample.locator('a[href^="https://github.com/MgnumX/"]').count() != 3
                or not all(str(w) in sample.inner_text() for w in (320, 360, 390, 768, 1440))):
            errors.append(f"{route} incomplete sample handoff")
    elif path == "/lab/":
        links('main a[href$="/work/dj-ai/"]', ["/work/dj-ai/"])
    elif path.startswith("/writing/") and slug in NOTES:
        project, _ = NOTES[slug]
        links("[data-case-action]", [AUTOMATION if slug == "inventory-reorder-csv" else ACTIONS[project]])
        links('main a[href*="/work/"]', [f"/work/{project}/"])
    elif path.startswith("/work/") and slug in ACTIONS:
        card = page.locator("[data-case-evidence]")
        fields = card.locator("dd").all_inner_texts()
        source = card.locator('a[href^="https://github.com/"]')
        if (card.count() != 1 or len(fields) != 3 or not all(f.strip() for f in fields)
                or not card.locator("h2").inner_text() or source.count() != 1
                or not re.search(r"/blob/[0-9a-f]{40}/", source.get_attribute("href"))
                or card.locator("time[datetime]").count() != 1
                or card.locator("time").inner_text() != card.locator("time").get_attribute("datetime")):
            errors.append(f"{route} missing evidence or unpinned source")
        links("[data-case-evidence] [data-case-action]", [ACTIONS[slug]])
        neighbors = page.locator("[data-case-neighbors] a").evaluate_all(
            "nodes => nodes.map(a => a.getAttribute('href'))")
        allowed = (
            {f"{prefix}/work/{other}/" for other in ACTIONS if other not in (slug, "dj-ai")}
            | {f"{prefix}{p}" for p in PRIVATE_CASE_DATES}
        )
        if (len(neighbors) != (0 if slug == "dj-ai" else 2) or len(neighbors) != len(set(neighbors))
                or set(neighbors) - allowed):
            errors.append(f"{route} unexpected neighbors: {neighbors}")
        if slug == "webfactory":
            links('main a[href$="#handoff"]', ["/partners/#handoff"])
        if slug == "scraper-empleos":
            links('[data-case-evidence] a[href$="/work/jobs-es/"]', ["/work/jobs-es/"])
        for note, (project, _) in NOTES.items():
            if project == slug:
                links('main a[href*="/writing/"]', [f"/writing/{note}/"])
    return errors


def check_navigation(browser, base):
    errors = []
    narrow = browser.new_page(viewport={"width": 320, "height": 740}, reduced_motion="reduce")
    for prefix in ("", "/es"):
        for path in ["/work/", "/lab/", *(f"/work/{slug}/" for slug in ACTIONS)]:
            narrow.goto(base + prefix + path)
            narrow.evaluate('document.documentElement.style.scrollbarGutter = "stable"')
            narrow.evaluate("document.fonts.ready")
            if issues := bounds(narrow):
                errors.append(f"{prefix}{path} 320px clipped: {issues[:3]}")
    narrow.close()
    mocks = []
    for theme in ("light", "dark"):
        for prefix, other in (("", "/es"), ("/es", "")):
            page = browser.new_page(color_scheme=theme, viewport={"width": 390, "height": 844},
                                    reduced_motion="reduce")
            page.set_default_timeout(4000)
            page.goto(base + prefix + "/")
            page.keyboard.press("Tab")
            if page.locator(".skip-link:focus").count() != 1:
                errors.append(f"{prefix}/ {theme} skip link is not first")
            page.keyboard.press("Enter")
            if page.locator("#main-content:focus").count() != 1:
                errors.append(f"{prefix}/ {theme} skip link focus")
            toggle = page.locator("[data-mobile-menu-toggle]")
            toggle.press("Enter")
            page.keyboard.press("Tab")
            if (toggle.get_attribute("aria-expanded") != "true"
                    or toggle.get_attribute("aria-label") != toggle.get_attribute("data-close-label")
                    or page.locator("[data-mobile-drawer] a:focus-visible").count() != 1):
                errors.append(f"{prefix}/ {theme} drawer focus or announcement")
            page.keyboard.press("Escape")
            if (not toggle.evaluate("el => el === document.activeElement")
                    or toggle.get_attribute("aria-expanded") != "false"
                    or toggle.get_attribute("aria-label") != toggle.get_attribute("data-open-label")):
                errors.append(f"{prefix}/ {theme} Escape or menu label")
            for path in ("/services/#applied-ai", "/partners/#handoff"):
                page.goto(base + prefix + path)
                page.evaluate("document.fonts.ready")
                switches = page.locator("[data-switch-lang]").evaluate_all("nodes => nodes.map(n => n.getAttribute('href'))")
                if switches != [other + path] * 2:
                    errors.append(f"{prefix}{path} drops section on language change")
                target = page.locator("#" + path.split("#")[1])
                top = target.bounding_box()["y"]
                if not 64 <= top < 150:
                    errors.append(f"{prefix}{path} {theme} anchor covered or misplaced at {top}")
                target.locator("a").first.focus()
                page.keyboard.press("Tab")
                if not page.evaluate("""() => {
                    const el = document.activeElement;
                    const r = el.getBoundingClientRect();
                    return el.matches(':focus-visible') && getComputedStyle(el).outlineStyle !== 'none'
                      && r.top >= 65 && r.bottom <= innerHeight;
                }"""):
                    errors.append(f"{prefix}{path} {theme} CTA focus is obscured")
            page.close()
            # Start all four timers before waiting. Normal motion must remain static too.
            mock = browser.new_page(color_scheme=theme, viewport={"width": 1440, "height": 900})
            mock.goto(base + prefix + "/partners/")
            mock.evaluate("document.fonts.ready")
            figure = mock.locator("[data-hero] figure")
            if (not figure.locator("figcaption").is_visible()
                    or ("ficticia" if prefix else "fictional") not in figure.inner_text()
                    or figure.evaluate("el => el.getAnimations({subtree:true}).length")):
                errors.append(f"{prefix}/partners/ {theme} illustration is animated or missing its label")
            mocks.append((mock, figure, figure.inner_html()))
    mocks[-1][0].wait_for_timeout(10_100)
    for mock, figure, initial in mocks:
        if initial != figure.inner_html() or figure.evaluate("el => el.getAnimations({subtree:true}).length"):
            errors.append(f"{mock.url} illustration changed after 10 seconds")
        mock.close()
    return errors
