---
# scriptgrain: generation 55b29703-7331-43cf-975b-42050290a57d, voice match 0.88 (2026-10-18), then Claude edit + fact-check (page-pipeline item 704)
title: "How do you track AI Overviews? What Google reports, what tools estimate, and what you can check yourself"
seoTitle: "How to Track AI Overviews: What You Can Measure"
summary: "Search Console has a report for Google's AI features, covering AI Overviews and AI Mode together. Add your analytics and sampled checks, and note that none of them gives a complete count."
metaDescription: "Search Console reports clicks from AI Overviews and AI Mode together. Combine that report with your analytics and sampled checks to track them."
category: "measure"
ours:
  - product: "visibilitytoai"
    why: "Search Console only covers Google, so if you also want to know whether ChatGPT, Claude, Gemini and Perplexity name and cite your company for buyers' questions, it tracks that."
related: ["how-to-rank-in-google-ai-overviews","what-is-ai-visibility"]
sources:
  - label: "Google Search Central: Optimizing your website for generative AI features on Google Search"
    url: "https://developers.google.com/search/docs/fundamentals/ai-optimization-guide"
  - label: "Search Console Help: What are impressions, position, and clicks?"
    url: "https://support.google.com/webmasters/answer/7042828"
  - label: "Search Console Help: Performance report (Search results)"
    url: "https://support.google.com/webmasters/answer/7576553"
  - label: "Google Analytics Help: Default channel group"
    url: "https://support.google.com/analytics/answer/9756891"
  - label: "Google Search Central: Using Search Console and Google Analytics data for SEO"
    url: "https://developers.google.com/search/docs/monitor-debug/google-analytics-search-console"
  - label: "MDN: Text fragments"
    url: "https://developer.mozilla.org/en-US/docs/Web/URI/Reference/Fragment/Text_fragments"
  - label: "Semrush: Keyword rank tracker (vendor feature page)"
    url: "https://www.semrush.com/features/keyword-rank-tracker/"
  - label: "Ahrefs: Rank Tracker (vendor feature page)"
    url: "https://ahrefs.com/rank-tracker"
  - label: "SE Ranking: Rank Tracker (vendor feature page)"
    url: "https://seranking.com/position-tracking.html"
  - label: "Search Console Help: Generative AI performance report (Search)"
    url: "https://support.google.com/webmasters/answer/16984139"
  - label: "Google Search Central: Identify Google Search traffic"
    url: "https://developers.google.com/search/docs/monitor-debug/identify-google-search-traffic"
  - label: "Google: AI Overviews and AI Mode in Search (May 2025)"
    url: "https://search.google/pdf/google-about-AI-overviews-AI-Mode.pdf"
faq:
  - q: "Can you see AI Overviews in Google Search Console?"
    a: "Yes. The generative AI performance report shows clicks, impressions and click-through rate for AI Overviews and AI Mode together, not AI Overviews alone. The traffic is also in the Performance report under the \"Web\" search type."
  - q: "How do you track traffic from AI Overviews in GA4?"
    a: "Mostly not in GA4 alone, except that Google tags UK clicks from its AI features with googsrc=ai-uk. Google Analytics Help says the Organic Search channel includes Google's AI Overviews and AI Mode, so those visits arrive as ordinary Google organic traffic."
  - q: "Do AI Overview clicks show up as organic search traffic?"
    a: "Yes. Search Console Help says clicking an external link in an AI Overview counts as a click, and GA4 puts AI Overviews and AI Mode in the Organic Search channel. They are excluded from GA4's AI Assistant channel."
  - q: "Do I need a paid tool to track AI Overviews?"
    a: "No. Search Console, GA4 and a regular manual log cover a lot. A paid tracker adds scale across more queries, but what it gives you is still a sample of results, so judge it on how openly it shows its working."
  - q: "Why do I see different AI Overviews from other people for the same search?"
    a: "Google says AI Mode and AI Overviews are likely to show different links for the same query. In our experience wording, location, device and timing also make a difference, which is why a dated log tells you more than one screenshot."
published: 2026-10-18
updated: 2026-12-22
status: "published"
---
Search Console already counts AI Overview clicks and impressions, and GA4 already files those visits under Organic Search. Search Console's generative AI report does not split AI Overviews from AI Mode or show queries, so the missing piece is a record of when an AI Overview appears and whether it links to you, from your own checks or from a tool's sample.

## What you can and cannot track

There are three separate questions, and each method answers a different one.

| Question | Best view | Main limit |
| --- | --- | --- |
| Does an AI Overview appear for my searches, and am I cited? | Manual checks or a third-party tracker | Only covers the queries, places and moments sampled |
| Are people clicking through to my site? | Search Console and GA4 | Search Console groups AI Overviews with AI Mode; GA4 mostly mixes them into organic |
| How often does this happen across my market? | A third-party tracker | Its keyword list and settings decide the answer |

None of these gives you a complete count of every AI Overview a real person saw. For how this fits with measuring AI answers more widely, see [measuring progress](/guide/#measurement).

## What Google itself reports about AI features

Traffic from AI Overviews and AI Mode is included in the overall search traffic in Search Console. It is reported in the Performance report, within the "Web" search type.

Search Console Help ("What are impressions, position, and clicks?") sets out how they are counted:

- **Clicks.** Clicking a link to an external page in an AI Overview counts as a click.
- **Impressions.** For AI Overviews, Google says "Standard impression rules apply."
- **Position.** "An AI Overview occupies a single position in search results," and every link inside it gets that same position.
- **AI Mode.** A click on an external link in AI Mode counts as a click, and a follow-up question is treated as a new query.
- **Search Labs.** Search Console does not include data from experiments in Search Labs.

Search Console also has a [generative AI performance report](https://support.google.com/webmasters/answer/16984139), available to all properties since 31 August 2026, with [clicks and click-through rate added on 1 December](https://developers.google.com/search/blog/2026/12/search-generative-ai-insights). It separates AI Overviews and AI Mode from the rest of your web search data, but not from each other.

Google also says AI Mode is likely to show different responses and links from AI Overviews. Both may use "query fan-out", running related searches to build a response. That is one documented reason a page can be cited for a search where it does not rank in the classic results.

## Tracking visibility: is your site cited in AI Overviews?

Search Console's generative AI performance report shows which of your pages appeared in AI Overviews or AI Mode, but not for which searches or what the answer said. For that you look, either yourself or through a tool, and both are sampling.

On variation, Google's documentation says responses are likely to differ between AI Mode and AI Overviews. It does not list every other cause. In practice (our observation, not a Google statement) the same search can show a different AI Overview, or none, depending on the wording, location, device and the time you check. A single screenshot is one data point, so log every check with its date, device and location.

## Tracking traffic: what Search Console and GA4 can and cannot show

**Search Console.** Use the Performance report with the "Web" search type and filter to the queries and pages you care about. Clicks and impressions from AI Overviews are already in those numbers, and the generative AI performance report shows them together with AI Mode's. Because all links in an AI Overview share one position, a change in average position on a query can mean an AI Overview has appeared or gone, as well as ordinary ranking movement. Every figure you read there is a combined one.

**GA4.** Google Analytics Help defines the Organic Search channel as visits from non-ad links in organic search results, "including Google's AI Overviews and AI Mode". The AI Assistant channel, which covers referrals from tools such as ChatGPT, Gemini and Copilot, explicitly excludes AI Overviews and AI Mode. Google's guide to using Search Console and Analytics together identifies Google search visits by session source "google" and session medium "organic".

So in GA4, an AI Overview click arrives as ordinary Google organic traffic, with one exception: for users in the United Kingdom, Google [adds `googsrc=ai-uk`](https://developers.google.com/search/docs/monitor-debug/identify-google-search-traffic) to links in its generative AI features. That tag does not separate AI Overviews from AI Mode, so any "AI Overviews traffic" figure from GA4 alone is an estimate.

Do not expect Search Console and GA4 to agree exactly. Google says clicks and sessions are calculated differently, and that what matters is that the general trends follow the same pattern.

**Text fragment links.** Some practitioners point out that AI Overview links can carry a text fragment (the `#:~:text=` part of a URL) and suggest using it to tag that traffic. Google does not document this as a tracking method. MDN explains that browsers strip the fragment directive from the URL during loading so that page scripts cannot read it directly, which means a standard analytics tag will not see it. Treat any setup built on this as an unconfirmed technique and test it on your own site before relying on it.

## Manual checks done properly

Manual checks are slow, but they show exactly what a searcher saw. This routine is our recommendation:

1. Pick a fixed list of queries that matter to your business, and keep it stable so results stay comparable.
2. Search in a clean, signed-out browser window to reduce personalisation.
3. Record the date, device and location for each check.
4. Note whether an AI Overview appeared, whether your site was linked, and which other sites were.
5. Repeat on a schedule rather than whenever you feel curious.

A spreadsheet is enough. The limit is coverage: you only learn about the queries you thought to type, and a competitor may be cited on many searches you never tried.

## What third-party trackers do, and how to judge one

Several rank trackers now report on AI Overviews. On their own feature pages:

- **Semrush** says its rank tracker "tracks AI Overviews" as well as AI Mode and other AI tools, and that it tracks visibility across devices and locations.
- **Ahrefs** says Rank Tracker monitors 19 SERP features, "including AI Overviews", on mobile and desktop, with locations from country down to ZIP code.
- **SE Ranking** says its tools check visibility across AI Overviews, AI Mode, ChatGPT and Gemini, with an AI Results Tracker showing daily positions.

Those are the vendors' own descriptions. Prices change and differ by plan, so check each vendor's pricing page on the day you look.

Whatever the tool, it runs the queries you (or it) chose, from the locations and devices it simulates, at the times it checks. Its output is a sample of results and never a census of what searchers saw. That is how we recommend reading any of them, whichever vendor it is. When comparing, ask:

1. Can you choose the queries, and how many are included?
2. Which locations and devices does it simulate?
3. How often does it re-check?
4. Does it show the captured result so you can verify it?
5. Does it tell a linked citation apart from a brand mention in the text?

A tool that shows its working is easier to trust than one that hands you a single score. Many small sites will not need one at all.

## A simple weekly routine

This is a suggested routine, small enough to keep doing:

1. In Search Console, note movement for your key pages and queries in the "Web" search type.
2. In GA4, check Organic Search landing pages for the same pages. Look at direction, not decimals.
3. Run your manual query list and log the results.
4. If you use a tracker, compare its sample with your manual log, and look closer where they disagree.
5. Write one line on what changed.

Weekly is usually enough. Day-to-day movement in AI results is easy to over-read.

## What not to read into the numbers

- **A tracker percentage describes its sample.** "Cited on a share of tracked keywords" says nothing about searches it did not run.
- **A traffic dip does not prove an AI Overview caused it.** Seasonality, ranking changes and changes to your own site all move organic visits.
- **A missing citation is a single observation.** You may not have checked the right search, place or moment.
- **Click-loss statistics need scrutiny.** Many published figures come from vendors. Ask who ran the study, on which queries, in which country and over what period, and treat a vendor's number as that vendor's claim.

For how AI answers are put together in the first place, see [how AI answers happen](/guide/#how-it-works). Common questions about GEO are answered in [questions](/guide/#questions), and the rest of our guides are in [all guides](/guides/).
