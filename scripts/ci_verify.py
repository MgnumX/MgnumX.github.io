import os
import subprocess
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
BASE_URL = "http://127.0.0.1:4321"

ROUTES = [
    "/",
    "/es/",
    "/partners/",
    "/es/partners/",
    "/work/",
    "/es/work/",
    "/work/jobs-es/",
    "/work/libreta-barrio-fiado/",
    "/work/oniro/",
    "/lab/",
    "/about/",
    "/es/about/",
    "/writing/",
    "/contact/",
]

VIEWPORTS = [
    ("390", 390, 844),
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

        # 1. Verify 404 handling
        try:
            urllib.request.urlopen(f"{BASE_URL}/definitely-missing-page-check/")
            failures.append("Expected 404 on missing route, got 200")
        except urllib.error.HTTPError as e:
            if e.code != 404:
                failures.append(f"Expected 404, got HTTP {e.code}")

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
            for route in ROUTES:
                console_errors.clear()
                page_errors.clear()
                resp = page.goto(f"{BASE_URL}{route}", wait_until="networkidle")
                if not resp or resp.status != 200:
                    failures.append(f"{route} returned {resp.status if resp else 'None'}")

                # Basic accessibility & DOM invariants
                checks = page.evaluate("""() => {
                    const main = document.querySelector('main');
                    const h1 = document.querySelector('h1');
                    const skip = document.querySelector('a.skip-link');
                    const lang = document.documentElement.getAttribute('lang');
                    const deadHash = Array.from(document.querySelectorAll('a')).filter(a => a.getAttribute('href') === '#').length;
                    const missingAlt = Array.from(document.querySelectorAll('img')).filter(i => !i.hasAttribute('alt')).length;
                    const badTarget = Array.from(document.querySelectorAll('a[target="_blank"]')).filter(a => !(a.getAttribute('rel') || '').includes('noopener')).length;
                    const internalHrefs = Array.from(document.querySelectorAll('a[href^="/"]')).map(a => a.getAttribute('href'));
                    return { main: !!main, h1: !!h1, skip: !!skip, lang, deadHash, missingAlt, badTarget, internalHrefs };
                }""")

                if not checks["main"] or not checks["h1"] or not checks["skip"] or not checks["lang"]:
                    failures.append(f"A11y landmark check failed on {route}: {checks}")
                if checks["deadHash"] > 0 or checks["missingAlt"] > 0 or checks["badTarget"] > 0:
                    failures.append(f"DOM check failed on {route}: {checks}")
                if console_errors or page_errors:
                    failures.append(f"Runtime errors on {route}: {console_errors} {page_errors}")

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
    print(f"CI_VERIFY_OK: {len(ROUTES)} routes, all links, a11y landmarks, responsive checks, theme & i18n passed.")


if __name__ == "__main__":
    main()
