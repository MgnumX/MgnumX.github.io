import json
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path("/home/emilio/Escritorio/portfolioweb-mgnumx/mgnumx-portfolio-next")
AXE_JS = ROOT / "node_modules/axe-core/axe.min.js"
BASE_URL = (sys.argv[1] if len(sys.argv) > 1 else "https://mgnumx.github.io").rstrip("/")
OUT_JSON = Path(sys.argv[2]) if len(sys.argv) > 2 else ROOT / "research/playwright/axe-live-results.json"

TARGETS = [
    ("home-light", f"{BASE_URL}/", False),
    ("home-dark", f"{BASE_URL}/", True),
    ("es-home-light", f"{BASE_URL}/es/", False),
    ("case-jobs-es-light", f"{BASE_URL}/work/jobs-es/", False),
]


def main():
    assert AXE_JS.exists(), f"Missing {AXE_JS}"
    axe_source = AXE_JS.read_text(encoding="utf-8")
    summary = {"axe_version": None, "targets": {}}

    with sync_playwright() as p:
        browser = p.chromium.launch(
            executable_path="/usr/bin/google-chrome-stable",
            headless=True,
            args=["--no-sandbox", "--disable-gpu"],
        )
        ctx = browser.new_context(viewport={"width": 1440, "height": 900})
        page = ctx.new_page()

        for label, url, dark in TARGETS:
            page.goto(url, wait_until="networkidle", timeout=45000)
            is_dark = page.evaluate("() => document.documentElement.classList.contains('dark')")
            if dark != is_dark:
                page.click("[data-theme-toggle]")
                page.wait_for_timeout(150)

            page.add_script_tag(content=axe_source)
            res = page.evaluate("""async () => {
                const r = await axe.run(document, {
                    runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] }
                });
                return {
                    version: axe.version,
                    violations: r.violations.map(v => ({
                        id: v.id,
                        impact: v.impact,
                        help: v.help,
                        nodes: v.nodes.length,
                        targets: v.nodes.slice(0, 3).map(n => n.target),
                    })),
                    passes_count: r.passes.length,
                    incomplete: r.incomplete.map(i => ({ id: i.id, help: i.help, nodes: i.nodes.length })),
                    inapplicable_count: r.inapplicable.length,
                };
            }""")
            summary["axe_version"] = res["version"]
            summary["targets"][label] = res
            print(f"{label}: violations={len(res['violations'])}, passes={res['passes_count']}, incomplete={len(res['incomplete'])}")

        browser.close()

    OUT_JSON.write_text(json.dumps(summary, indent=2, ensure_ascii=False))
    print(f"Wrote {OUT_JSON}")


if __name__ == "__main__":
    main()
