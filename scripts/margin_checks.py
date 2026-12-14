"""Verify the bilingual calculator without contacting anyone or sending inputs."""
from urllib.parse import parse_qs, urlsplit

from offer_checks import bounds

PATH = "/tools/agency-margin/"


def check_margin(browser, base):
    for prefix, decimal in (("", "."), ("/es", ",")):
        url = base + prefix + PATH
        ctx = browser.new_context(accept_downloads=True, reduced_motion="reduce",
                                  viewport={"width": 390, "height": 844})
        page = ctx.new_page()
        page.set_default_timeout(5000)
        requests = []
        page.on("request", lambda req: requests.append(req.url))
        page.goto(url)
        page.wait_for_selector("#scenario:enabled")
        page.evaluate("document.fonts.ready")
        assert all(r.startswith(base + "/") for r in requests)
        requests.clear()

        def storage():
            return (ctx.storage_state(indexed_db=True), page.evaluate("JSON.stringify(sessionStorage)"))

        def drafts():
            return page.locator('main a[href^="mailto:"]').evaluate_all("a => a.map(x => x.href)")

        def value(key):
            return page.locator(f'[data-out="{key}"]').inner_text().replace("\xa0", "")

        def verify_example():
            assert page.input_value("#vendor") == "250"
            assert value("margin") == "56" + decimal + "25%"
            assert value("contribution") == "US$450" and value("cost") == "US$350"
            assert value("markup") == "128" + decimal + "57%"
            assert value("minimum") == "US$583" + decimal + "34"
            assert page.locator("#quick-result").inner_text().endswith("US$450")
            assert page.locator(".margin-split div").is_visible()

        before, emails = storage(), drafts()
        assert len(set(emails)) == 3
        for href in emails:
            params = parse_qs(urlsplit(href).query)
            assert set(params) == {"subject", "body"} and len(params["body"][0].splitlines()) == 5
            assert not any(c.isdigit() for c in params["body"][0] + params["subject"][0])
        verify_example()
        page.fill("#price", "300")
        assert value("margin") == "−16" + decimal + "67%" and value("contribution") == "−US$50"
        assert page.locator(".margin-split").is_hidden()
        page.locator("#announcement").filter(has_text="−US$50").wait_for(state="attached")
        assert not bounds(page)
        for key, bad in (("price", "0"), ("target", "100"), ("hours", "-2"), ("extra", ""), ("hourly", "1,000")):
            old = page.input_value("#" + key)
            page.fill("#" + key, bad)
            assert page.locator("#err-" + key).is_visible()
            assert page.locator("#valid-result").is_hidden() and page.is_disabled("#save-estimate")
            assert "US$" not in page.inner_text("#quick-result")
            page.fill("#" + key, old)
        for key in ("vendor", "hours", "extra"):
            page.fill("#" + key, "0")
        assert page.is_visible("#zero-warning") and page.is_disabled("#save-estimate")
        page.click("#restore")
        verify_example()

        page.locator('input[value="landing"]').press("ArrowRight")
        assert page.input_value("#vendor") == "450" and page.is_visible("#base-warning")
        assert page.is_visible('[data-plan="website"]')
        page.fill("#vendor", "528,60")
        page.fill("#price", "1777.13")
        assert value("cost") == "US$628" + decimal + "60"
        assert page.is_visible("#edit-warning") and page.is_hidden("#base-warning")
        page.locator("[data-plan=website] summary").click()
        assert page.locator('[data-plan=website] a[href^="mailto:"]').is_visible()
        assert drafts() == emails and storage() == before
        with page.expect_download() as event:
            page.click("#save-estimate")
        report = event.value.path().read_text()
        assert "1777.13" in report and "528,60" in report and value("minimum") in report
        assert "@" not in report and not requests, requests
        assert storage() == before

        page.check('input[value="automation-pilot"]')
        assert page.input_value("#vendor") == "500" and page.is_visible("#base-warning")
        assert page.is_visible('[data-plan="automation-pilot"] [data-draft="workflow"]')
        page.set_viewport_size({"width": 320, "height": 720})
        page.fill("#price", ".01")
        assert not bounds(page)
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
        page.click("#restore")
        verify_example()
        assert page.url == url and drafts() == emails and storage() == before and not requests, requests
        ctx.close()

        fallback = browser.new_page(java_script_enabled=False)
        fallback.goto(url)
        assert fallback.locator("noscript").is_visible()
        assert fallback.is_disabled("#price") and fallback.is_disabled("#save-estimate")
        assert fallback.locator('[data-out="minimum"]').inner_text() == "US$583" + decimal + "34"
        fallback.locator("[data-plan=landing] summary").click()
        assert fallback.locator('[data-plan=landing] a[href^="mailto:"]').is_visible()
        fallback.close()
        print(f"{prefix}{PATH} margin, privacy, export, reset and no-JS example passed")
