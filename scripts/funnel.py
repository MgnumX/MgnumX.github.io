"""Read a private CSV snapshot from stdin. No persistence or network access."""
import csv
import json
import sys
from collections import Counter
from datetime import date, timedelta
from decimal import Decimal
from statistics import median

FIELDS = ("key", "channel", "offer", "locale", "proof", "received", "qualified", "proposed", "reserved",
          "closed", "discarded", "reason", "cancelled", "paid_usd", "refund_usd", "cost_usd", "hours")


def summarize(rows, today):
    # The last row for an opportunity is the complete current snapshot.
    records = {}
    for row in rows:
        if not row["received"]:
            continue
        if not row["key"].strip():
            raise ValueError("An actual enquiry needs an opaque opportunity key")
        records[row["key"]] = row

    stages = ("received", "qualified", "proposed", "reserved", "closed")
    totals = Counter({stage: 0 for stage in stages})
    qualified = Counter()
    delays = []
    contribution, hours = Decimal(0), Decimal(0)
    due = cancelled = 0
    for row in records.values():
        dates = [date.fromisoformat(row[k]) for k in stages if row[k]]
        if dates != sorted(dates) or any(not row[k] for k in stages[:len(dates)]):
            raise ValueError("Stage dates must be chronological and consecutive")
        totals.update(stages[:len(dates)])
        if row["qualified"]:
            qualified[row["channel"].strip() or "unknown", row["offer"].strip() or "unknown"] += 1
        if row["reserved"]:
            delays.append((dates[3] - dates[0]).days)
        if row["discarded"] and not row["reserved"]:
            due += date.fromisoformat(row["discarded"]) + timedelta(days=90) <= today
        if row["cancelled"]:
            date.fromisoformat(row["cancelled"])
            cancelled += 1
        paid, refunds, cost, spent = (Decimal(row[k] or 0)
                                      for k in ("paid_usd", "refund_usd", "cost_usd", "hours"))
        if not all(v.is_finite() and v >= 0 for v in (paid, refunds, cost, spent)):
            raise ValueError("Use finite, non-negative amounts and hours")
        contribution += paid - refunds - cost
        hours += spent

    return {
        **totals,
        "cancelled": cancelled,
        "qualified_by_channel_and_offer": [
            {"channel": c, "offer": o, "count": n} for (c, o), n in sorted(qualified.items())
        ],
        "percent_of_previous_stage": {
            b: round(100 * totals[b] / totals[a], 2) if totals[a] else None
            for a, b in zip(stages, stages[1:])
        },
        "median_days_to_reservation": median(delays) if delays else None,
        "net_usd_per_hour": float(round(contribution / hours, 2)) if hours else None,
        "discarded_due_for_review": due,
    }


if __name__ == "__main__":
    reader = csv.DictReader(sys.stdin)
    if reader.fieldnames != list(FIELDS):
        sys.exit("Expected header " + ",".join(FIELDS))
    print(json.dumps(summarize(reader, date.today()), indent=2))
