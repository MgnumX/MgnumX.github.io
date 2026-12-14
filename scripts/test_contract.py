import unittest
from datetime import date
from pathlib import Path

from funnel import FIELDS, summarize
from offer_checks import Anchors, PARTNERS, SITE, check_brief, check_fragment, check_offer


class OfferTests(unittest.TestCase):
    def test_fragments(self):
        pages = {"/services/": Anchors('<article id="a"></article>')}
        for href in ("#a", "../services/#a", "/services/#a", SITE + "/services/#a"):
            self.assertFalse(check_fragment(pages, "/services/", href))
        self.assertTrue(check_fragment(pages, "/", "/services/#absent"))
        pages["/services/"] = Anchors('<p id="a"></p><p id="a"></p>')
        self.assertTrue(check_fragment(pages, "/", "/services/#a"))

    def test_translated_and_reordered_offers(self):
        offers = [
            {"url": SITE + "/partners/#website", "name": "Sitio",
             "priceSpecification": {"@type": "PriceSpecification", "priceCurrency": "USD", "minPrice": "450"}},
            {"url": SITE + "/partners/#landing", "name": "Campaña", "price": "250", "priceCurrency": "USD"},
        ]
        for offer in reversed(offers):
            key = offer["url"].split("#")[1]
            self.assertFalse(check_offer("/partners/", key, offer, PARTNERS[key]))
        for wrong in ({"price": "450"}, {"priceCurrency": "EUR"}, {"url": SITE + "/partners/#landing"}):
            self.assertTrue(check_offer("/partners/", "website", offers[0] | wrong, PARTNERS["website"]))

    def test_brief_drift(self):
        root = Path(__file__).resolve().parents[1] / "public/briefs"
        for lang in ("en", "es"):
            brief = (root / f"mgnumx-white-label-brief-{lang}.md").read_text()
            self.assertFalse(check_brief(lang, brief))
            for changed in (brief.replace("450", "250"), brief.replace("US$", "EUR"),
                            brief.replace("from ", "").replace("desde ", "")):
                self.assertTrue(check_brief(lang, changed))


class FunnelTests(unittest.TestCase):
    today = date(2026, 12, 14)
    row = dict.fromkeys(FIELDS, "") | {"received": "2026-09-01", "key": "A"}

    def test_duplicate_unknown_origin_and_click(self):
        rows = [self.row, self.row | {"key": "B"}, self.row | {"qualified": "2026-09-02"}]
        result = summarize(rows, self.today)
        self.assertEqual([result[k] for k in ("received", "qualified", "reserved")], [2, 1, 0])
        self.assertEqual(result["percent_of_previous_stage"]["qualified"], 50)
        self.assertIsNone(result["percent_of_previous_stage"]["reserved"])
        self.assertEqual(result["qualified_by_channel_and_offer"][0]["channel"], "unknown")
        self.assertEqual(result, summarize(rows + [{"key": "click", "received": ""}], self.today))

    def test_include_lost_time_and_review_expired_records(self):
        rows = [self.row | {"qualified": "2026-09-02", "proposed": "2026-09-03",
                            "reserved": "2026-09-05", "paid_usd": "120", "cost_usd": "20", "hours": "3"},
                self.row | {"key": "B", "hours": "1", "discarded": "2026-09-05"}]
        result = summarize(rows, self.today)
        self.assertEqual(result["net_usd_per_hour"], 25)
        self.assertEqual(result["median_days_to_reservation"], 4)
        self.assertEqual(result["discarded_due_for_review"], 1)
        self.assertIsNone(summarize([], self.today)["net_usd_per_hour"])

    def test_incomplete_history_rejected(self):
        with self.assertRaises(ValueError):
            summarize([self.row | {"reserved": "2026-09-01"}], self.today)
