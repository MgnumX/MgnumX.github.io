"""Exercise the field guide and project filters in the built site."""


def check_design(browser, base):
    errors = []
    for prefix, last in [("", "Spectacled bear"), ("/es", "Oso de anteojos")]:
        for width, mode in [(320, "dark"), (1024, "light")]:
            page = browser.new_page(viewport={"width": width, "height": 820},
                                    color_scheme=mode, reduced_motion="reduce")
            tag = f"{prefix}/ {mode} {width}px"
            page.goto(base + prefix + "/")
            guide = page.locator("[data-guide]")
            prev, nxt = guide.locator("button").all()
            original = guide.locator("img")
            sheet = guide.locator(".specimen")
            original.evaluate("img => img.decode()")
            prev.press("Enter")
            if (not sheet.is_visible() or original.is_visible()
                    or guide.locator("[data-species]").text_content() != last):
                errors.append(f"{tag} previous failed to wrap to the bear")
            sheet.evaluate("""el => {
                const img = new Image();
                img.src = getComputedStyle(el).backgroundImage.split('"')[1];
                return img.decode();
            }""")
            page.keyboard.press("Tab")
            if not nxt.evaluate("button => button.matches(':focus-visible')"):
                errors.append(f"{tag} next illustration not reachable by keyboard")
            positions = set()
            for plate in range(1, 8):
                page.keyboard.press("Space")
                number = guide.locator("[data-number]").text_content()
                if (number != f"Fig. {plate:02d}" or original.is_visible() != (plate == 1)
                        or sheet.is_visible() != (plate != 1)):
                    errors.append(f"{tag} wrong illustration at {plate}")
                if plate != 1:
                    positions.add(sheet.evaluate("el => getComputedStyle(el).backgroundPosition"))
                if guide.evaluate("el => el.scrollWidth > el.clientWidth + 1"):
                    errors.append(f"{tag} figure {plate} overflows")
            if len(positions) != 6:
                errors.append(f"{tag} expected six distinct atlas illustrations")

            page.goto(base + prefix + "/partners/")
            puma = page.locator(".agency-art img")
            puma.evaluate("img => img.decode()")
            if (puma.get_attribute("fetchpriority") != "high" or
                    page.evaluate("performance.getEntriesByType('resource').some(r => r.name.endsWith('/art/atlas.webp'))")):
                errors.append(f"{tag} agency hero fetches the atlas or lacks high priority")

            page.goto(base + prefix + "/writing/salary-guardrails-in-spanish-job-scrapers/")
            page.evaluate("document.fonts.ready")
            if page.locator("pre").evaluate("el => el.scrollWidth > el.clientWidth + 1"):
                errors.append(f"{tag} salary examples require horizontal scrolling")

            page.goto(base + prefix + "/work/")
            groups = ["featured", "analytics", "lab"]
            for key in [*groups, "all"]:
                button = page.locator(f'[data-filter="{key}"]')
                button.click()
                visible = page.locator("[data-work-section]:visible").evaluate_all(
                    "list => list.map(el => el.dataset.workSection)")
                if (visible != (groups if key == "all" else [key])
                        or button.get_attribute("aria-pressed") != "true"
                        or page.locator('[data-filter][aria-pressed=true]').count() != 1):
                    errors.append(f"{tag} filter {key} failed")
            page.close()

        page = browser.new_page(java_script_enabled=False, viewport={"width": 390, "height": 844})
        page.goto(base + prefix + "/")
        if (not page.locator("[data-guide] img").is_visible()
                or page.locator("[data-guide] button:visible").count()
                or not page.locator("[data-mobile-drawer] nav").is_visible()):
            errors.append(f"{prefix}/ static navigation or illustration fallback failed")
        page.goto(base + prefix + "/work/")
        if (page.locator("[data-filter]:visible").count()
                or page.locator("[data-work-section]:visible").count() != 3):
            errors.append(f"{prefix}/work/ inaccessible without JS")
        page.close()
    return errors
