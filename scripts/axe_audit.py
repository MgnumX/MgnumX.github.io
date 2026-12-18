import json
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
AXE_JS = ROOT / "node_modules/axe-core/axe.min.js"
BASE_URL = (sys.argv[1] if len(sys.argv) > 1 else "http://127.0.0.1:4321").rstrip("/")
OUT_JSON = Path(sys.argv[2]) if len(sys.argv) > 2 else ROOT / ".astro/axe-results.json"

TARGETS = [
    (f"{lang}-{route.strip('/') or 'home'}-{theme}", f"{BASE_URL}{prefix}/{route}", theme)
    for lang, prefix in (("en", ""), ("es", "/es"))
    for route in ("", "partners/", "proveedores/", "tools/agency-margin/", "services/", "contact/", "work/jobs-es/", "work/webfactory/",
                  "lab/", "work/", "writing/inventory-reorder-csv/", "writing/white-label-landing-page-checklist/",
                  "writing/salary-guardrails-in-spanish-job-scrapers/")
    for theme in ("light", "dark")
]


def main():
    assert AXE_JS.exists(), f"Missing {AXE_JS}"
    axe_source = AXE_JS.read_text(encoding="utf-8")
    summary = {"axe_version": None, "targets": {}}

    with sync_playwright() as p:
        browser = p.chromium.launch(
            headless=True,
            args=["--no-sandbox", "--disable-gpu"],
        )
        for label, url, theme in TARGETS:
            ctx = browser.new_context(viewport={"width": 1440, "height": 900}, color_scheme=theme,
                                      reduced_motion="reduce")
            page = ctx.new_page()
            page.goto(url, wait_until="load", timeout=45000)
            page.evaluate("document.fonts.ready")
            assert page.locator("html.dark").count() == int(theme == "dark"), label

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
            ctx.close()
            summary["axe_version"] = res["version"]
            summary["targets"][label] = res
            print(f"{label}: violations={len(res['violations'])}, passes={res['passes_count']}, incomplete={len(res['incomplete'])}")

        browser.close()

    OUT_JSON.parent.mkdir(parents=True, exist_ok=True)
    OUT_JSON.write_text(json.dumps(summary, indent=2, ensure_ascii=False))
    print(f"Wrote {OUT_JSON}")
    if any(result["violations"] for result in summary["targets"].values()):
        sys.exit(1)


if __name__ == "__main__":
    main()
