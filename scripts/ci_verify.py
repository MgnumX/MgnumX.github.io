import json
import os
import re
import subprocess
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
BASE_URL = "http://127.0.0.1:4321"
SITE_URL = "https://mgnumx.github.io"
PERSON_ID = f"{SITE_URL}/#person"
WEBSITE_ID = f"{SITE_URL}/#website"

ROUTES = [
    "/",
    "/work/",
    "/work/jobs-es/",
    "/work/libreta-barrio-fiado/",
    "/work/oniro/",
    "/work/dj-ai/",
    "/work/scraper-empleos/",
    "/lab/",
    "/about/",
    "/writing/",
    "/writing/salary-guardrails-in-spanish-job-scrapers/",
    "/writing/local-first-pwa-and-resilient-llm-fallback-in-oniro/",
    "/writing/atomic-cache-invalidation-and-synthetic-testing-in-dj-ai/",
    "/contact/",
    "/partners/",
    "/es/",
    "/es/work/",
    "/es/work/jobs-es/",
    "/es/work/libreta-barrio-fiado/",
    "/es/work/oniro/",
    "/es/work/dj-ai/",
    "/es/work/scraper-empleos/",
    "/es/lab/",
    "/es/about/",
    "/es/writing/",
    "/es/writing/salary-guardrails-in-spanish-job-scrapers/",
    "/es/writing/local-first-pwa-and-resilient-llm-fallback-in-oniro/",
    "/es/writing/atomic-cache-invalidation-and-synthetic-testing-in-dj-ai/",
    "/es/contact/",
    "/es/partners/",
    "/services/",
    "/es/services/",
    "/work/webfactory/",
    "/es/work/webfactory/",
    "/work/international-lead-engine/",
    "/es/work/international-lead-engine/",
    "/work/retail-kpi-dashboard/",
    "/es/work/retail-kpi-dashboard/",
]

VIEWPORTS = [
    ("390", 390, 844),
    ("768", 768, 1024),
    ("1440", 1440, 900),
]


def wait_server():
    for _ in range(40):
        try:
            r = urllib.request.urlopen(BASE_URL, timeout=1)
            if r.status == 200:
                return
        except Exception:
            time.sleep(0.25)
    raise RuntimeError("Astro preview server did not start on :4321")


def collect_id_refs(obj, is_graph_root_node=False):
    refs = []
    if isinstance(obj, dict):
        for k, v in obj.items():
            if is_graph_root_node and k == "@id":
                continue
            if k == "@id" and isinstance(v, str) and v.startswith(f"{SITE_URL}/"):
                refs.append(v)
            else:
                refs.extend(collect_id_refs(v, False))
    elif isinstance(obj, list):
        for item in obj:
            refs.extend(collect_id_refs(item, False))
    return refs


def main():
    proc = subprocess.Popen(
        ["npx", "astro", "preview", "--host", "127.0.0.1", "--port", "4321"],
        cwd=str(ROOT),
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
    failures = []
    try:
        wait_server()

        # 1. Verify 404 handling & dist/404.html SEO hygiene
        try:
            urllib.request.urlopen(f"{BASE_URL}/definitely-missing-page-check/")
            failures.append("Expected 404 on missing route, got 200")
        except urllib.error.HTTPError as e:
            if e.code != 404:
                failures.append(f"Expected 404, got HTTP {e.code}")

        dist_404 = ROOT / "dist" / "404.html"
        if not dist_404.exists():
            failures.append("Missing dist/404.html")
        else:
            html_404 = dist_404.read_text(encoding="utf-8")
            if "noindex, nofollow" not in html_404:
                failures.append("dist/404.html missing 'noindex, nofollow'")
            if 'rel="canonical"' in html_404 or "hreflang=" in html_404:
                failures.append("dist/404.html must not emit canonical or hreflang tags")

        # 2. Verify discovery endpoints & XML sitemap
        for endpoint in ("/robots.txt", "/llms.txt", "/rss.xml", "/es/rss.xml", "/sitemap-index.xml", "/sitemap-0.xml"):
            try:
                resp = urllib.request.urlopen(f"{BASE_URL}{endpoint}", timeout=5)
                if resp.status != 200:
                    failures.append(f"Endpoint {endpoint} returned {resp.status}")
            except Exception as ex:
                failures.append(f"Endpoint {endpoint} failed: {ex}")

        try:
            sm_bytes = urllib.request.urlopen(f"{BASE_URL}/sitemap-0.xml", timeout=5).read()
            sm_root = ET.fromstring(sm_bytes)
            ns = {
                "sm": "http://www.sitemaps.org/schemas/sitemap/0.9",
                "xhtml": "http://www.w3.org/1999/xhtml",
            }
            url_elems = sm_root.findall("sm:url", ns)
            expected_urls = {f"{SITE_URL}{r}" for r in ROUTES}
            found_urls = set()
            for url_el in url_elems:
                loc = url_el.findtext("sm:loc", default="", namespaces=ns)
                found_urls.add(loc)
                if "404" in loc:
                    failures.append(f"Sitemap must not contain 404 URL: {loc}")
                lastmod = url_el.findtext("sm:lastmod", default="", namespaces=ns)
                if not lastmod:
                    failures.append(f"Sitemap <url> missing <lastmod>: {loc}")
                alt_langs = {
                    link.attrib.get("hreflang")
                    for link in url_el.findall("xhtml:link", ns)
                }
                for req_lang in ("en", "es", "x-default"):
                    if req_lang not in alt_langs:
                        failures.append(f"Sitemap <url> {loc} missing xhtml:link hreflang='{req_lang}'")
            if found_urls != expected_urls:
                missing = sorted(expected_urls - found_urls)
                extra = sorted(found_urls - expected_urls)
                failures.append(f"Sitemap URL mismatch: missing={missing}, extra={extra}")
        except Exception as ex:
            failures.append(f"Failed parsing /sitemap-0.xml: {ex}")

        chrome_bin = "/usr/bin/google-chrome-stable"
        launch_opts = {"headless": True, "args": ["--no-sandbox", "--disable-gpu"]}
        if os.path.exists(chrome_bin):
            launch_opts["executable_path"] = chrome_bin

        with sync_playwright() as p:
            browser = p.chromium.launch(**launch_opts)
            ctx = browser.new_context(viewport={"width": 1440, "height": 900})
            page = ctx.new_page()

            console_errors = []
            page_errors = []
            page.on("console", lambda m: console_errors.append(m.text) if m.type == "error" else None)
            page.on("pageerror", lambda e: page_errors.append(str(e)))

            checked_internal = set()
            seen_titles = {}
            seen_descriptions = {}

            for route in ROUTES:
                console_errors.clear()
                page_errors.clear()
                page.set_viewport_size({"width": 1440, "height": 900})
                resp = page.goto(f"{BASE_URL}{route}", wait_until="networkidle")
                if not resp or resp.status != 200:
                    failures.append(f"{route} returned {resp.status if resp else 'None'}")

                # Accessibility, DOM, and SEO metadata invariants
                checks = page.evaluate("""() => {
                    const main = document.querySelector('main');
                    const h1s = document.querySelectorAll('h1');
                    const skip = document.querySelector('a.skip-link');
                    const lang = document.documentElement.getAttribute('lang');
                    const deadHash = Array.from(document.querySelectorAll('a')).filter(a => a.getAttribute('href') === '#').length;
                    const missingAlt = Array.from(document.querySelectorAll('img')).filter(i => !i.hasAttribute('alt')).length;
                    const badTarget = Array.from(document.querySelectorAll('a[target="_blank"]')).filter(a => !(a.getAttribute('rel') || '').includes('noopener')).length;
                    const internalHrefs = Array.from(document.querySelectorAll('a[href^="/"]')).map(a => a.getAttribute('href'));

                    const metaContent = (sel) => document.querySelector(sel)?.getAttribute('content') || '';
                    const linkHref = (sel) => document.querySelector(sel)?.getAttribute('href') || '';
                    const hreflangs = {};
                    document.querySelectorAll('link[rel="alternate"][hreflang]').forEach(el => {
                        hreflangs[el.getAttribute('hreflang')] = el.getAttribute('href') || '';
                    });
                    const ldScripts = Array.from(document.querySelectorAll('script[type="application/ld+json"]')).map(s => s.textContent || '');

                    return {
                        main: !!main,
                        h1Count: h1s.length,
                        skip: !!skip,
                        lang,
                        deadHash,
                        missingAlt,
                        badTarget,
                        internalHrefs,
                        title: document.title.trim(),
                        description: metaContent('meta[name="description"]').trim(),
                        robots: metaContent('meta[name="robots"]').toLowerCase(),
                        contentLanguage: metaContent('meta[http-equiv="content-language"]'),
                        canonical: linkHref('link[rel="canonical"]'),
                        hreflangs,
                        og: {
                            site_name: metaContent('meta[property="og:site_name"]'),
                            title: metaContent('meta[property="og:title"]'),
                            description: metaContent('meta[property="og:description"]'),
                            url: metaContent('meta[property="og:url"]'),
                            image: metaContent('meta[property="og:image"]'),
                            image_width: metaContent('meta[property="og:image:width"]'),
                            image_height: metaContent('meta[property="og:image:height"]'),
                            locale: metaContent('meta[property="og:locale"]'),
                            locale_alternate: metaContent('meta[property="og:locale:alternate"]'),
                        },
                        twitterCard: metaContent('meta[name="twitter:card"]'),
                        ldScripts,
                    };
                }""")

                if not checks["main"] or checks["h1Count"] != 1 or not checks["skip"] or not checks["lang"]:
                    failures.append(f"A11y landmark/H1 check failed on {route}: main={checks['main']} h1Count={checks['h1Count']} skip={checks['skip']} lang={checks['lang']}")
                if checks["deadHash"] > 0 or checks["missingAlt"] > 0 or checks["badTarget"] > 0:
                    failures.append(f"DOM check failed on {route}: deadHash={checks['deadHash']} missingAlt={checks['missingAlt']} badTarget={checks['badTarget']}")
                if console_errors or page_errors:
                    failures.append(f"Runtime errors on {route}: {console_errors} {page_errors}")

                # Title & description uniqueness + length gates
                title = checks["title"]
                desc = checks["description"]
                if not (35 <= len(title) <= 60):
                    failures.append(f"{route} title length {len(title)} out of [35, 60]: {title!r}")
                if title in seen_titles:
                    failures.append(f"Duplicate title between {seen_titles[title]} and {route}: {title!r}")
                seen_titles[title] = route

                if not (120 <= len(desc) <= 160):
                    failures.append(f"{route} description length {len(desc)} out of [120, 160]: {desc!r}")
                if desc in seen_descriptions:
                    failures.append(f"Duplicate description between {seen_descriptions[desc]} and {route}: {desc!r}")
                seen_descriptions[desc] = route

                # Canonical, hreflang, content-language, robots, OG/Twitter
                expected_canonical = f"{SITE_URL}{route}"
                if checks["canonical"] != expected_canonical:
                    failures.append(f"{route} canonical={checks['canonical']!r} expected={expected_canonical!r}")

                expected_en_path = route[3:] if route.startswith("/es/") else route
                expected_es_path = "/es/" if expected_en_path == "/" else f"/es{expected_en_path}"
                hl = checks["hreflangs"]
                if (
                    hl.get("en") != f"{SITE_URL}{expected_en_path}"
                    or hl.get("es") != f"{SITE_URL}{expected_es_path}"
                    or hl.get("x-default") != hl.get("en")
                ):
                    failures.append(f"{route} hreflang mismatch: {hl}")

                if checks["contentLanguage"] != checks["lang"]:
                    failures.append(f"{route} content-language={checks['contentLanguage']!r} != html lang={checks['lang']!r}")
                if "index" not in checks["robots"] or "follow" not in checks["robots"]:
                    failures.append(f"{route} robots meta invalid: {checks['robots']!r}")

                for og_key, og_val in checks["og"].items():
                    if not og_val:
                        failures.append(f"{route} missing og:{og_key}")
                if not checks["twitterCard"]:
                    failures.append(f"{route} missing twitter:card")

                # JSON-LD @graph checks
                if len(checks["ldScripts"]) != 1:
                    failures.append(f"{route} expected 1 JSON-LD script, found {len(checks['ldScripts'])}")
                else:
                    try:
                        ld = json.loads(checks["ldScripts"][0])
                        graph = ld.get("@graph", [])
                        defined_ids = {n.get("@id") for n in graph if isinstance(n, dict) and n.get("@id")}
                        if PERSON_ID not in defined_ids or WEBSITE_ID not in defined_ids:
                            failures.append(f"{route} JSON-LD missing #person or #website: {defined_ids}")
                        for node in graph:
                            for ref_id in collect_id_refs(node, True):
                                if ref_id not in defined_ids:
                                    failures.append(f"{route} dangling JSON-LD @id reference: {ref_id}")
                        if route not in ("/", "/es/"):
                            types = {n.get("@type") for n in graph if isinstance(n, dict)}
                            if "BreadcrumbList" not in types:
                                failures.append(f"{route} missing BreadcrumbList in JSON-LD")
                    except Exception as ex:
                        failures.append(f"{route} invalid JSON-LD: {ex}")

                for href in checks["internalHrefs"]:
                    clean = href.split("#")[0]
                    if clean and clean not in checked_internal:
                        checked_internal.add(clean)
                        try:
                            r = urllib.request.urlopen(f"{BASE_URL}{clean}", timeout=5)
                            if r.status != 200:
                                failures.append(f"Internal link {clean} returned {r.status}")
                        except Exception as ex:
                            failures.append(f"Internal link {clean} failed: {ex}")

                for label, w, h in VIEWPORTS:
                    page.set_viewport_size({"width": w, "height": h})
                    page.wait_for_timeout(80)
                    ov = page.evaluate("() => document.documentElement.scrollWidth > document.documentElement.clientWidth")
                    if ov:
                        failures.append(f"Horizontal overflow on {route} at {label}px")

            # Home commercial hierarchy gates
            home_routes = {
                "/": ("en", ["Less manual work", "More business", "Libreta", "WebFactory", "International Lead Engine", "Oniro", "Retail KPI"]),
                "/es/": ("es", ["Menos trabajo manual", "Más negocio", "Libreta", "WebFactory", "International Lead Engine", "Oniro", "Retail KPI"]),
            }
            for route, (lang, tokens) in home_routes.items():
                try:
                    page.goto(f"{BASE_URL}{route}", wait_until="networkidle")
                    if page.get_attribute("html", "lang") != lang:
                        failures.append(f"{route} has the wrong lang attribute")
                    main_text = page.locator("main").inner_text()
                    for token in tokens:
                        if token not in main_text:
                            failures.append(f"{route} is missing home token {token!r}")
                    locale_path = "/es" if lang == "es" else ""
                    # Commercial order: case-study links inside the selected-work section
                    page_html = page.content()
                    work_start = page_html.find('id="work"')
                    if work_start == -1:
                        failures.append(f"{route} missing selected-work section")
                        continue
                    work_end = page_html.find("<section", work_start + 10)
                    work_html = page_html[work_start:work_end] if work_end != -1 else page_html[work_start:]
                    hrefs = re.findall(r'href="([^"]*/work/[^"]*)"', work_html)
                    ordered = []
                    for href in hrefs:
                        if href and href not in ordered:
                            ordered.append(href)
                    expected = [
                        f"{locale_path}/work/libreta-barrio-fiado/",
                        f"{locale_path}/work/webfactory/",
                        f"{locale_path}/work/international-lead-engine/",
                        f"{locale_path}/work/oniro/",
                        f"{locale_path}/work/retail-kpi-dashboard/",
                    ]
                    seq = [h for h in ordered if h in expected]
                    if seq != expected:
                        failures.append(f"{route} projects are not in commercial order: {seq}")
                except Exception as exc:
                    failures.append(f"{route} home gate error: {exc}")

            # Work index: commercial cases first, technical evidence after, lab separate
            work_routes = {"/work/": "", "/es/work/": "/es"}
            for route, locale_path in work_routes.items():
                try:
                    page.goto(f"{BASE_URL}{route}", wait_until="networkidle")
                    page_html = page.content()
                    featured_start = page_html.find('data-work-section="featured"')
                    featured_end = page_html.find('data-work-section="analytics"', featured_start + 20)
                    featured_html = page_html[featured_start:featured_end]
                    expected = [
                        f"{locale_path}/work/libreta-barrio-fiado/",
                        f"{locale_path}/work/webfactory/",
                        f"{locale_path}/work/international-lead-engine/",
                        f"{locale_path}/work/oniro/",
                        f"{locale_path}/work/retail-kpi-dashboard/",
                        f"{locale_path}/work/jobs-es/",
                        f"{locale_path}/work/scraper-empleos/",
                    ]
                    hrefs = re.findall(r'href="([^"]*/work/[^"]*)"', featured_html)
                    ordered = []
                    for href in hrefs:
                        if href not in ordered:
                            ordered.append(href)
                    seq = [h for h in ordered if h in expected]
                    if seq != expected:
                        failures.append(f"{route} featured work order mismatch: {seq}")
                    if any("dj-ai" in h for h in ordered):
                        failures.append(f"{route} dj-ai is still presented as commercial work")
                    orders = [
                        re.sub(r"<[^>]+>", "", value).strip()
                        for value in re.findall(
                            r'<span class="font-mono text-xs font-semibold text-\[var\(--accent\)\]">(.*?)</span>',
                            featured_html,
                            re.S,
                        )
                    ]
                    if orders != [f"0{i}" for i in range(1, 8)]:
                        failures.append(f"{route} featured order labels mismatch: {orders}")

                    lab_start = page_html.find('data-work-section="lab"')
                    lab_html = page_html[lab_start:]
                    if f"{locale_path}/work/dj-ai/" not in lab_html:
                        failures.append(f"{route} lab section is missing dj-ai")
                    if "https://marihuaneros.com" not in lab_html:
                        failures.append(f"{route} lab section is missing marihuaneros")
                except Exception as exc:
                    failures.append(f"{route} work order gate error: {exc}")

            # New case-study pages must use their actual publication date in RSS
            for endpoint in ("/rss.xml", "/es/rss.xml"):
                xml = urllib.request.urlopen(f"{BASE_URL}{endpoint}", timeout=5).read().decode("utf-8")
                for slug in ("webfactory", "international-lead-engine", "retail-kpi-dashboard"):
                    match = re.search(
                        rf'<link>[^<]*{re.escape(slug)}/</link>\s*<guid>.*?</guid>\s*<pubDate>(.*?)</pubDate>',
                        xml,
                        re.S,
                    )
                    if not match or match.group(1) != "Fri, 11 Dec 2026 00:00:00 GMT":
                        failures.append(f"{endpoint} has the wrong pubDate for {slug}: {match.group(1) if match else 'missing'}")

            # Inventory demo gates: fixed fictional totals plus a working CSV download
            demo_routes = {"/": "1,240", "/es/": "1.240"}
            for route, total in demo_routes.items():
                try:
                    page.goto(f"{BASE_URL}{route}", wait_until="networkidle")
                    main_text = page.locator("main").inner_text()
                    if total not in main_text:
                        failures.append(f"{route} demo missing formatted total {total!r}")
                    if "23" not in main_text or "8" not in main_text:
                        failures.append(f"{route} demo missing low/out totals")
                    download_link = page.locator("a[data-inventory-download][download]")
                    if download_link.count() != 1:
                        failures.append(f"{route} demo must use a native CSV download link that works without JavaScript")
                        continue
                    href = download_link.get_attribute("href") or ""
                    if not href.startswith("data:text/csv"):
                        failures.append(f"{route} demo download is not a self-contained CSV link")
                        continue
                    csv_text = urllib.parse.unquote(href.split(",", 1)[1])
                    lines = csv_text.splitlines()
                    if lines[0] != "sku,product,current_stock,reorder_point,reorder_quantity" or len(lines) != 32:
                        failures.append(f"{route} demo CSV content mismatch: {len(lines)} lines")
                    with page.expect_download() as download_info:
                        download_link.click()
                    download = download_info.value
                    if download.suggested_filename != "mgnumx-inventory-restock-demo.csv":
                        failures.append(f"{route} demo wrong CSV filename: {download.suggested_filename}")
                except Exception as exc:
                    failures.append(f"{route} demo gate error: {exc}")

            # The download must work with JavaScript disabled, not only as a data URL in the DOM
            nojs = browser.new_context(java_script_enabled=False, accept_downloads=True)
            nojs_page = nojs.new_page()
            for route in demo_routes:
                try:
                    nojs_page.goto(f"{BASE_URL}{route}", wait_until="networkidle")
                    link = nojs_page.locator("a[data-inventory-download][download]")
                    if link.count() != 1:
                        failures.append(f"{route} no-JS demo download link missing")
                        continue
                    with nojs_page.expect_download() as download_info:
                        link.click()
                    download = download_info.value
                    if download.suggested_filename != "mgnumx-inventory-restock-demo.csv":
                        failures.append(f"{route} no-JS demo wrong filename: {download.suggested_filename}")
                except Exception as exc:
                    failures.append(f"{route} no-JS demo gate error: {exc}")
            nojs.close()

            # White-label landing content gates
            partner_routes = {
                "/partners/": ("en", "/briefs/mgnumx-white-label-brief-en.md"),
                "/es/partners/": ("es", "/briefs/mgnumx-white-label-brief-es.md"),
            }
            for route, (lang, brief) in partner_routes.items():
                page.goto(f"{BASE_URL}{route}", wait_until="networkidle")
                main_text = page.locator("main").inner_text()
                for price in ("US$250", "US$450", "US$500"):
                    if price not in main_text:
                        failures.append(f"{route} is missing price {price}")
                if "juane.morillo@outlook.com" not in page.content():
                    failures.append(f"{route} is missing the email CTA")
                if "wa.me" in page.content():
                    failures.append(f"{route} still links to WhatsApp")
                if page.get_attribute("html", "lang") != lang:
                    failures.append(f"{route} has the wrong lang attribute")
                if page.locator(f'a[href="{brief}"][download]').count() != 1:
                    failures.append(f"{route} is missing its downloadable brief")
                if page.locator('link[rel="alternate"][hreflang="es"]').count() != 1:
                    failures.append(f"{route} is missing the Spanish hreflang")
                canonical = page.get_attribute('link[rel="canonical"]', "href") or ""
                if not canonical.endswith(route):
                    failures.append(f"{route} has the wrong canonical: {canonical}")

                # Prices must be bound to stable plan IDs, not array position
                ld = json.loads(page.locator('script[type="application/ld+json"]').first.text_content() or "{}")
                offers = {}
                for node in ld.get("@graph", []):
                    for offer in node.get("offers", []) if isinstance(node, dict) else []:
                        name = offer.get("name", "")
                        if "Automation pilot" in name or "Piloto" in name:
                            offers["automation-pilot"] = offer
                        elif "Custom integration" in name or "Integración a medida" in name:
                            offers["custom-integration"] = offer
                        elif "Landing implementation" in name or "Implementación de landing" in name:
                            offers["landing"] = offer
                        elif "Website implementation" in name or "Implementación de web" in name:
                            offers["website"] = offer
                        elif "support" in name.lower() or "Soporte" in name:
                            offers["support"] = offer
                checks = {
                    "automation-pilot": lambda o: o.get("priceSpecification", {}).get("minPrice") == "500",
                    "custom-integration": lambda o: "price" not in o and "priceSpecification" not in o,
                    "landing": lambda o: o.get("price") == "250",
                    "website": lambda o: o.get("price") == "450",
                    "support": lambda o: "price" not in o and "priceSpecification" not in o,
                }
                for plan_id, check in checks.items():
                    offer = offers.get(plan_id)
                    if not offer:
                        failures.append(f"{route} JSON-LD missing offer {plan_id}")
                    elif not check(offer):
                        failures.append(f"{route} JSON-LD wrong price for {plan_id}: {offer}")
                for plan_id in ("automation-pilot", "custom-integration", "landing", "website", "support"):
                    if page.locator(f"#{plan_id}").count() != 1:
                        failures.append(f"{route} missing stable anchor #{plan_id}")

            # Services page commercial gates
            services_routes = {
                "/services/": ("en", ["Business Process Automation", "Applied AI Integration", "Data & System Integration", "US$500"]),
                "/es/services/": ("es", ["Automatización de Procesos de Negocio", "Integración de IA Aplicada", "Datos e Integración de Sistemas", "US$500"]),
            }
            for route, (lang, tokens) in services_routes.items():
                try:
                    page.goto(f"{BASE_URL}{route}", wait_until="networkidle")
                    main_text = page.locator("main").inner_text()
                    for token in tokens:
                        if token not in main_text:
                            failures.append(f"{route} is missing commercial token {token!r}")
                    if "juane.morillo@outlook.com" not in page.content():
                        failures.append(f"{route} is missing the email CTA")
                    if page.get_attribute("html", "lang") != lang:
                        failures.append(f"{route} has the wrong lang attribute")
                    canonical = page.get_attribute('link[rel="canonical"]', "href") or ""
                    if not canonical.endswith(route):
                        failures.append(f"{route} has the wrong canonical: {canonical}")

                    ld = json.loads(page.locator('script[type="application/ld+json"]').first.text_content() or "{}")
                    offers = {}
                    for node in ld.get("@graph", []):
                        for offer in node.get("offers", []) if isinstance(node, dict) else []:
                            name = offer.get("name", "")
                            if "Business Process Automation" in name or "Automatización de Procesos" in name:
                                offers["business-automation"] = offer
                            elif "Applied AI" in name or "IA Aplicada" in name:
                                offers["applied-ai"] = offer
                            elif "Data & System" in name or "Datos e Integración" in name:
                                offers["data-integration"] = offer
                    automation = offers.get("business-automation", {})
                    if automation.get("priceSpecification", {}).get("minPrice") != "500" or automation.get("priceSpecification", {}).get("priceCurrency") != "USD":
                        failures.append(f"{route} automation offer must expose minPrice 500 USD, got {automation}")
                    for service_id in ("applied-ai", "data-integration"):
                        offer = offers.get(service_id)
                        if not offer:
                            failures.append(f"{route} JSON-LD missing offer {service_id}")
                        elif "price" in offer or "priceCurrency" in offer or "priceSpecification" in offer:
                            failures.append(f"{route} {service_id} must not publish a non-numeric price: {offer}")
                except Exception as exc:
                    failures.append(f"{route} service gate error: {exc}")

            # Verify the partner language switch
            page.goto(f"{BASE_URL}/partners/", wait_until="networkidle")
            page.click('header a[href="/es/partners/"]')
            page.wait_for_load_state("networkidle")
            if not page.url.endswith("/es/partners/"):
                failures.append("Language switch failed on /partners/ -> /es/partners/")

            # Verify interactive theme & language switches
            page.set_viewport_size({"width": 1280, "height": 800})
            page.goto(f"{BASE_URL}/work/", wait_until="networkidle")
            page.click('header a[href="/es/work/"]')
            page.wait_for_load_state("networkidle")
            if not page.url.endswith("/es/work/"):
                failures.append("Language switch failed on /work/ -> /es/work/")

            before = page.evaluate("() => document.documentElement.classList.contains('dark')")
            page.click("[data-theme-toggle]")
            after = page.evaluate("() => document.documentElement.classList.contains('dark')")
            if before == after:
                failures.append("Theme toggle did not change html.dark")

            browser.close()
    finally:
        proc.terminate()
        proc.wait(timeout=5)

    if failures:
        print("CI_VERIFY_FAILED:")
        for f in failures:
            print(" -", f)
        sys.exit(1)
    print(f"CI_VERIFY_OK: {len(ROUTES)} routes, SEO metadata, JSON-LD @graph, sitemap, all links, a11y landmarks, responsive checks, theme & i18n passed.")


if __name__ == "__main__":
    main()
