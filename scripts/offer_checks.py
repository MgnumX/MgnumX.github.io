"""Black-box tests of the static EN/ES commercial contract. Never send mail."""
import json
import re
from collections import Counter
from html.parser import HTMLParser
from urllib.parse import parse_qs, unquote, urljoin, urlsplit

SITE = "https://mgnumx.github.io"
EMAIL = "juane.morillo@outlook.com"
PARTNERS = {"landing": ("fixed", 250), "website": ("from", 450),
            "automation-pilot": ("from", 500), "custom-integration": None, "support": None}
SERVICES = {"business-automation": ("from", 500), "applied-ai": None, "data-integration": None}
SIZES = [(320, 740), (360, 800), (390, 844), (768, 1024), (1440, 900)]


class Anchors(HTMLParser):
    def __init__(self, html):
        super().__init__()
        self.ids = Counter()
        self.links = []
        self.feed(html)

    def handle_starttag(self, tag, attrs):
        props = dict(attrs)
        if "id" in props:
            self.ids[props["id"]] += 1
        if tag == "a" and props.get("href"):
            self.links.append(props["href"])


def check_fragment(pages, route, href):
    u = urlsplit(urljoin(SITE + route, href))
    if u.hostname != urlsplit(SITE).hostname or not u.fragment:
        return []
    target = pages.get(u.path)
    count = target.ids[unquote(u.fragment)] if target else 0
    return [] if count == 1 else [f"{route} → {href} resolves to {count} elements"]


def check_links(dist):
    pages = {"/" + f.relative_to(dist).as_posix().removesuffix("index.html"):
             Anchors(f.read_text()) for f in dist.rglob("*.html")}
    errors = []
    for route, page in pages.items():
        for href in page.links:
            errors.extend(check_fragment(pages, route, href))
    llms = (dist / "llms.txt").read_text()
    for href in re.findall(r"\]\(([^)]+)\)", llms):
        errors.extend(check_fragment(pages, "/llms.txt", href))
    for key in SERVICES:
        if f"{SITE}/services/#{key}" not in llms:
            errors.append(f"llms.txt missing #{key}")
    for lang in ("en", "es"):
        brief = (dist / f"briefs/mgnumx-white-label-brief-{lang}.md").read_text()
        errors.extend(check_brief(lang, brief))
        route = "/partners/" if lang == "en" else "/es/partners/"
        line = next((line for line in llms.splitlines() if f"({SITE}{route})" in line), "")
        if sorted(re.findall(r"(?:from |desde )?US\$\d+", line)) != sorted(
                [price_label(lang, p) for p in PARTNERS.values() if p]):
            errors.append(f"llms.txt {route} rates incorrect: {line}")
    return errors


def price_label(lang, rate):
    prefix = ("from " if lang == "en" else "desde ") if rate[0] == "from" else ""
    return f"{prefix}US${rate[1]}"


def check_brief(lang, brief):
    errors = []
    if EMAIL not in brief:
        errors.append(f"{lang} brief address missing")
    for key, expected in PARTNERS.items():
        lines = [s for s in brief.splitlines() if f"<!-- {key} -->" in s]
        label = price_label(lang, expected) if expected else None
        if len(lines) != 1 or (label and not lines[0].endswith("— " + label)) or (
                not label and re.search(r"\d|\$", lines[0])):
            errors.append(f"{lang} brief #{key}: expected {label}, got {lines}")
    return errors


def check_offer(route, key, offer, rate):
    expected = {}
    if rate and rate[0] == "fixed":
        expected = {"price": str(rate[1]), "priceCurrency": "USD"}
    elif rate:
        expected = {"priceSpecification": {"@type": "PriceSpecification",
                                           "minPrice": str(rate[1]), "priceCurrency": "USD"}}
    actual = {k: v for k, v in offer.items() if "price" in k.lower()}
    if actual != expected or offer.get("url") != f"{SITE}{route}#{key}":
        return [f"{route} #{key} expected {expected} and canonical fragment, got {actual}, {offer.get('url')}"]
    return []


def check_draft(route, lang, key, href, name):
    u = urlsplit(href)
    args = parse_qs(u.query)
    subject = args.get("subject", [""])[0]
    body = args.get("body", [""])[0].splitlines()
    if (u.scheme != "mailto" or u.path != EMAIL or set(args) != {"subject", "body"}
            or name not in subject or f"[{lang.upper()}]" not in subject or len(body) != 5
            or any(not line.endswith("?") or (lang == "es") != line.startswith("¿") for line in body)):
        return [f"{route} #{key} invalid draft for {name}: {subject!r}, {len(body)} questions"]
    return []


# Match commercial facts rather than complete sentences or translated offer names.
SCOPE = {
    "landing": {
        "en": ("one responsive page", "5 sections", "one language", "approved", "design", "copy",
               "consolidated revision", "48 consecutive hours", "availability", "start", "50%", "access"),
        "es": ("una página", "5 secciones", "un idioma", "aprobados", "diseño", "textos",
               "ronda consolidada", "48 horas corridas", "disponibilidad", "inicio", "50 %", "accesos"),
    },
    "website": {
        "en": ("up to 3 static pages", "one language", "shared template"),
        "es": ("hasta 3 páginas estáticas", "un idioma", "plantilla compartida"),
    },
    "automation-pilot": {
        "en": ("workflow", "one input", "one output", "sample", "expected result"),
        "es": ("proceso", "una entrada", "una salida", "muestra", "resultado esperado"),
    },
    "support": {
        "en": ("response window", "hours cap"),
        "es": ("ventana de atención", "tope de horas"),
    },
}
SCOPE["business-automation"] = SCOPE["automation-pilot"]
TOPIC = {
    "landing": ("agency", "agency", "agencia"),
    "website": ("agency", "agency", "agencia"),
    "automation-pilot": ("workflow", "how often", "frecuencia"),
    "business-automation": ("workflow", "how often", "frecuencia"),
    "support": ("support", "hours cap", "tope de horas"),
    **{key: ("integration", "volume", "volumen")
       for key in ("applied-ai", "data-integration", "custom-integration")},
}


def check_cards(page, route, lang, expected):
    errors = []
    graph = json.loads(page.locator('script[type="application/ld+json"]').text_content())["@graph"]
    offers = [o for node in graph for o in node.get("offers", [])]
    ids = [urlsplit(o.get("url", "")).fragment for o in offers]
    if sorted(ids) != sorted(expected):
        errors.append(f"{route} incorrect offer IDs {ids}")
    for key, rate in expected.items():
        card = page.locator("#" + key)
        if card.count() != 1:
            errors.append(f"{route} #{key} expected one card, got {card.count()}")
            continue
        offer = next((o for o in offers if urlsplit(o.get("url", "")).fragment == key), {})
        errors.extend(check_offer(route, key, offer, rate))
        name = card.locator("h2,h3").first.inner_text().strip()
        if not name or name != offer.get("name"):
            errors.append(f"{route} #{key} heading and schema disagree")
        price = card.locator("[data-price]")
        value = price.inner_text().strip() if price.count() == 1 else ""
        want = price_label(lang, rate) if rate else ("By quote" if lang == "en" else "A cotizar")
        if value.casefold() != want.casefold():
            errors.append(f"{route} #{key} expected {want}, got {value!r}")
        email = card.locator('a[href^="mailto:"]')
        href = email.first.get_attribute("href") if email.count() == 1 else ""
        errors.extend(check_draft(route, lang, key, href, name))
        topic, en, es = TOPIC[key]
        body = parse_qs(urlsplit(href).query).get("body", [""])[0].casefold()
        if (en if lang == "en" else es) not in body or not card.locator(f'[data-draft="{topic}"]').count():
            errors.append(f"{route} #{key} wrong questions")
        copy = " ".join(card.inner_text().casefold().split())
        for fact in SCOPE.get(key, {}).get(lang, ()):
            if fact not in copy:
                errors.append(f"{route} #{key} missing scope detail {fact!r}")
    return errors


def bounds(page):
    return page.evaluate("""() => {
        const errors = [];
        const limit = document.documentElement.clientWidth;
        for (const el of document.querySelectorAll('main h1, main h2, main h3, main p, main a, main button, main dd, main dt, main li, main summary, main [data-price]')) {
            if (!el.getClientRects().length || el.closest('table, [role=img]')) continue;
            const range = document.createRange();
            range.selectNodeContents(el);
            let left = 0, right = limit;
            for (let p = el.parentElement; p; p = p.parentElement) {
                if (getComputedStyle(p).overflowX === 'visible') continue;
                const r = p.getBoundingClientRect();
                left = Math.max(left, r.left);
                right = Math.min(right, r.right);
            }
            const rects = [...range.getClientRects(), ...el.getClientRects()];
            if (rects.some(r => r.left < left-1 || r.right > right+1))
                errors.push([el.tagName, el.innerText.trim().slice(0,40), left, right, Math.max(...rects.map(r => r.right))]);
        }
        return errors;
    }""")



def check_hero(page, route, prefix, lang, partner):
    errors = []
    hero = page.locator("[data-hero]")
    if hero.count() != 1:
        return [f"{route} expected one hero, got {hero.count()}"]
    paths = ("#brief", "#tarifas") if partner else (prefix + "/contact/", prefix + "/partners/")
    price = price_label(lang, PARTNERS["landing"] if partner else SERVICES["business-automation"])
    if price not in hero.locator("[data-price]").inner_text():
        errors.append(f"{route} hero missing {price}")
    for selector in ["h1", "p:first-of-type", "[data-price]", *(f'a[href="{path}"]' for path in paths)]:
        item = hero.locator(selector).first
        rect = item.bounding_box()
        if (not item.is_visible() or not rect or rect["y"] < 0 or
                rect["y"] + rect["height"] > page.viewport_size["height"] + 1):
            errors.append(f"{route} {selector} not fully visible at {page.viewport_size}: {rect}")
    return errors


def check_copy(page, route, *, denied):
    errors = []
    # Use a local double. The test must never write to a user's clipboard.
    page.evaluate("""denied => {
      window.writes = [];
      Object.defineProperty(navigator, 'clipboard', { configurable:true, value:{
        writeText: async value => {
          if (denied) throw new DOMException('Denied', 'NotAllowedError');
          window.writes.push(value);
        }
      }});
    }""", denied)
    draft = page.locator("main details[data-draft]").first
    initial = page.url
    for target in ("address", "questions"):
        button = draft.locator(f'[data-copy="{target}"]')
        button.focus()
        button.press("Enter")
        status = draft.locator('[role="status"]')
        expected = button.get_attribute("data-manual" if denied else "data-done")
        if status.inner_text() != expected or not expected or initial != page.url:
            errors.append(f"{route} {target} clipboard feedback failed, denied={denied}")
    actual = page.evaluate("window.writes")
    body = "\n".join(draft.locator("li").all_inner_texts())
    if actual != ([] if denied else [EMAIL, body]):
        errors.append(f"{route} invalid clipboard payloads")
    return errors


def check_journeys(browser, base):
    errors = []
    for js, theme in ((True, "light"), (True, "dark"), (False, "light")):
        ctx = browser.new_context(java_script_enabled=js, color_scheme=theme, reduced_motion="reduce")
        page = ctx.new_page()
        page.set_default_timeout(5000)
        page.on("request", lambda req: errors.append(f"Unexpected external resource: {req.url}")
                if req.url.startswith(("http:", "https:")) and urlsplit(req.url).netloc != urlsplit(base).netloc
                else None)
        page.on("pageerror", lambda error: errors.append(f"{page.url} {error}"))
        for lang, prefix in (("en", ""), ("es", "/es")):
            for path in ("/", "/partners/", "/services/", "/contact/", "/work/webfactory/"):
                route = prefix + path
                page.goto(base + route)
                page.evaluate("document.fonts.ready")
                partner = path == "/partners/"
                if js and theme == "light" and path in ("/partners/", "/services/"):
                    rates = PARTNERS if partner else SERVICES
                    errors.extend(check_cards(page, route, lang, rates))
                    description = page.locator('meta[name="description"]').get_attribute("content")
                    if any(price_label(lang, r) not in description for r in rates.values() if r):
                        errors.append(f"{route} description disagrees with offers")
                    if partner:
                        order = page.locator("#tarifas [id]").evaluate_all("els => els.map(el => el.id)")
                        if order != list(PARTNERS):
                            errors.append(f"{route} unexpected presentation order {order}")
                if partner and not js:
                    for code in ("en", "es"):
                        url = f"/briefs/mgnumx-white-label-brief-{code}.md"
                        link = page.locator(f'#brief a[download][href="{url}"]')
                        if not link.is_visible() or ctx.request.get(base + url).status != 200:
                            errors.append(f"{route} missing downloadable {url}")
                        with page.expect_download() as download:
                            link.click()
                        if download.value.suggested_filename != url.split("/")[-1]:
                            errors.append(f"{route} wrong download for {code}")
                for draft in page.locator("main [data-draft]").all():
                    if draft.get_attribute("open") is None:
                        draft.locator("summary").press("Enter")
                    href = draft.locator("a").get_attribute("href")
                    questions = draft.locator("li").all_inner_texts()
                    address = draft.locator('[data-source="address"]')
                    if (not address.is_visible() or address.inner_text() != EMAIL or
                            parse_qs(urlsplit(href).query).get("body") != ["\r\n".join(questions)]):
                        errors.append(f"{route} draft and selectable text disagree")
                    if not js and draft.locator("button:visible").count():
                        errors.append(f"{route} inactive copy controls without JS")
                    if path in ("/", "/contact/"):
                        context = ("Inventory" if lang == "en" else "inventario") if path == "/" else (
                            "Workflow" if lang == "en" else "proceso")
                        errors.extend(check_draft(route, lang, path, href, context))
                if path == "/contact/" and js:
                    errors.extend(check_copy(page, route, denied=False))
                    errors.extend(check_copy(page, route, denied=True))
                page.evaluate("window.scrollTo(0,0)")
                for w, h in SIZES:
                    page.evaluate("value => document.documentElement.style.scrollbarGutter = value",
                                  "stable" if w == 320 else "auto")
                    page.set_viewport_size({"width": w, "height": h})
                    page.evaluate("window.scrollTo(0,0)")
                    # Chromium can return the previous frame's text ranges after a resize.
                    problems = bounds(page)
                    if problems:
                        page.wait_for_timeout(150)
                        problems = bounds(page)
                    if problems:
                        errors.append(f"{route} {w}px {theme} JS={js} clipped: {problems[:3]}")
                    if path in ("/", "/partners/") and w in (390, 1440):
                        errors.extend(check_hero(page, route, prefix, lang, partner))
                if js:
                    keys = page.evaluate("Object.keys(localStorage).concat(Object.keys(sessionStorage))")
                    if set(keys) - {"mgnumx-theme"} or ctx.cookies():
                        errors.append(f"{route} unexpected browser storage")
        ctx.close()

    # A 1280x960 display at 400% has a 320x240 layout viewport.
    zoom = browser.new_context(viewport={"width": 320, "height": 240},
                               device_scale_factor=4, reduced_motion="reduce")
    tab = zoom.new_page()
    for prefix in ("", "/es"):
        for path in ("/", "/partners/", "/services/", "/contact/"):
            tab.goto(base + prefix + path)
            tab.evaluate("document.fonts.ready")
            if problems := bounds(tab):
                errors.append(f"{prefix}{path} 400% reflow: {problems[:3]}")
    zoom.close()

    # Keyboard, storage unavailable, and actual anchors. Do not activate mailto links.
    for js in (True, False):
        ctx = browser.new_context(java_script_enabled=js, reduced_motion="reduce",
                                  viewport={"width": 390, "height": 844})
        ctx.add_init_script("""Object.defineProperty(window, 'localStorage', {
            get() {throw new DOMException('Disabled', 'SecurityError')}
        })""")
        page = ctx.new_page()
        page.set_default_timeout(5000)
        page.on("pageerror", lambda error: errors.append(f"{page.url} {error}"))
        for prefix in ("", "/es"):
            page.goto(base + prefix + "/")
            if js:
                toggle = page.locator("[data-mobile-menu-toggle]")
                label = toggle.get_attribute("aria-label")
                toggle.press("Enter")
                if toggle.get_attribute("aria-label") == label or toggle.get_attribute("aria-expanded") != "true":
                    errors.append(f"{prefix}/ menu did not open")
                page.keyboard.press("Escape")
                if toggle.get_attribute("aria-expanded") != "false" or not toggle.evaluate("el => el === document.activeElement"):
                    errors.append(f"{prefix}/ menu failed Escape")
            for target in ("/contact/", "/partners/"):
                page.goto(base + prefix + "/")
                page.locator(f'[data-hero] a[href="{prefix}{target}"]').press("Enter")
                page.wait_for_url(base + prefix + target)
            for anchor in ("tarifas", "brief"):
                page.locator(f'[data-hero] a[href="#{anchor}"]').press("Enter")
                page.wait_for_url(f"**/#{anchor}")
                box = page.locator("#" + anchor).bounding_box()
                if not box or not 0 <= box["y"] < 150:
                    errors.append(f"{prefix}/partners/ #{anchor} off screen: {box}")
        ctx.close()
    return errors
