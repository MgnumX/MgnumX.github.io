# Search and citation checks

The site serves 22 pairs of English and Spanish pages. The two practical guides pair a buyer question with a reproducible example, a primary source and an offer. Prices come from the same data as the public cards. The briefs, CSVs and articles are available without an account. No request data, search terms or analytics identifiers are saved by the guides.

## Discovery

- Submit [the direct sitemap](https://mgnumx.github.io/sitemap.xml) as the single entry point for this release. Keep the existing index and its child available for readers of earlier versions. Astro writes the alternate language URLs and x-default. The direct file is a copy of the validated single chunk. Review the build hook before splitting the site into several chunks. Avoid updating modification dates just because a build ran.
- Each locale has a self-canonical URL, an equivalent language switch, internal links within two steps of its home page and a separate feed. Feed item identifiers and original dates are stable. The bilingual reading index at [llms.txt](https://mgnumx.github.io/llms.txt) is generated from the same content. It is optional for consumers and is not a ranking signal claimed by this project.
- The person identifier is stable across languages. The profile page describes the author, the home page introduces the work, the articles identify their author and primary source, and project evidence belongs to a specific snapshot. The private project only cites the public aggregate. The original pages and screenshot descriptions are the source of truth.
- Search access inherits the site's existing public robots rule. OAI-SearchBot and GPTBot are separate policies. This change leaves training permissions unchanged.

## Acceptance checks

Run the checks in [README](../README.md#build--verify) against a clean build. [Search tests](../scripts/test_search.py) check the crawler rules, the static link graph in each language, download destinations, the two CSVs, reading list coverage, author links, pinned sources and structured data. [Discovery tests](../scripts/evidence_checks.py) preserve historical publication dates and the guide-to-project links.

After deployment, compare the HTTPS responses with the reviewed files. Inspect the direct XML in Search Console. An accepted submission only confirms receipt. Check the read date, discovered URLs, indexed pages and Google-selected canonicals separately. If fetching fails, use live inspection and record the actual error before making another change. Do not repeatedly submit the same unchanged URLs.

## Reviewing outcomes

Review the following pairs after recrawl. Compare equivalent date ranges. Keep property data and commercial records private.

| Question | Starting page | Evidence | Next step |
| --- | --- | --- | --- |
| What does a Python automation pilot cost? | `/services/` | One input, one result and acceptance example | Describe a workflow |
| How can I build an Excel reorder list? | `/writing/inventory-reorder-csv/` | Source CSV, spreadsheet formula and expected output | Review the automation scope |
| What should my agency supply before a white-label build? | `/writing/white-label-landing-page-checklist/` | Brief, QA report and review criteria | Check the landing package |
| What should we charge to keep our target margin? | `/tools/agency-margin/` | Local worksheet, cost breakdown, minimum resale price and example | Review the service scope or prepare a private brief |
| Who handles delivery and revisions? | `/partners/` | Direct terms and handoff example | Submit a brief by email |

Use the same paths under `/es/` for Spanish. Record impressions, clicks and the presence of relevant queries by page. Separately record the exact cited URL, date and product for an observed AI answer. If Bing Webmaster Tools is available, review AI Performance citations and grounding queries. Keep missing information marked unknown. An impression, a citation and a qualified enquiry are different events. Avoid claim inflation from small samples or anecdotal prompts.

## Official references

- [Google · Generative AI search](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)
- [Google · Article and author data](https://developers.google.com/search/docs/appearance/structured-data/article)
- [Google · Sitemaps report and retrieval errors](https://support.google.com/webmasters/answer/7451001)
- [OpenAI · Web crawlers](https://developers.openai.com/api/docs/bots)
- [Perplexity · Crawlers](https://docs.perplexity.ai/docs/resources/perplexity-crawlers)
- [Microsoft · AI Performance](https://blogs.bing.com/webmaster/2026/2/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview/)
