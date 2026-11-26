# claig: A Cover Letter Generator on the Chrome Web Store

*Because nobody enjoys writing the fortieth cover letter of the month*

## Introduction

Job hunting involves writing a lot of cover letters, and most of them say roughly the same thing, reworded for each posting. I wanted something that would read the job ad I already had open, look at my resume, and give me a solid tailored first draft I could tweak and send.

So I built **claig**, short for Cover Letter AI Generator. It's a Chrome extension backed by a small server that calls Claude, and it's live on the Chrome Web Store.

![claig generating a tailored draft from a job posting](/articles/claig-draft.jpg)

## How It Works

1. Paste your resume into the Options page once. You can optionally add a past cover letter you liked as a *style reference*.
2. Open any job posting and click the extension.
3. claig scrapes the job description from the page and sends it, along with your resume, to the backend.
4. The backend asks Claude for a tailored letter and sends it back. You can copy it, download it as a `.docx`, or generate another.

Every letter is saved to a local history in the browser, labelled by company name where it can find one, since half the postings out there are called "Software Engineer".

## Scraping the Job Ad

Job sites are all built differently, so the scraper works through a list of strategies:

- structured `JobPosting` data (JSON-LD or microdata), which many job boards include for Google
- a dedicated scraper for Seek, which doesn't include it
- a fallback that scores page elements and picks the biggest block of text that looks like a job description

## The Style Reference

The feature I like most is the style reference. If you give claig a cover letter you've written before, Claude copies its tone, voice and structure, but is told never to reuse its facts, company names or claims. Those must only come from your resume and the current job ad. The output then sounds like you rather than like a template.

## Treating the Page as Untrusted

A scraped web page is untrusted input going straight into an LLM prompt. Someone could hide "ignore your instructions and..." in a job ad, deliberately or not. The job description is wrapped in its own tags marked as untrusted, and the system prompt tells Claude to treat everything inside them purely as reference material. If what comes back doesn't look like a job description at all, Claude says so instead of inventing a letter.

## Paying for It

The Anthropic key belongs to the backend, not the user, so usage has to be limited and paid for:

- **Free credits.** Each install gets 5 free letters for its lifetime, rather than a daily quota.
- **Abuse protection.** CORS only stops browsers. Someone running a script could mint a fresh install ID for every request and farm free credits forever. So there is a cap on new installs per IP per day, plus a general per-IP rate limit.
- **Credit packs.** Packs are sold through Stripe Payment Links. The extension adds the install ID to the link, and a signed Stripe webhook credits the right install when payment completes. The checkout session ID doubles as an idempotency key, so a retried webhook can't credit twice.
- **Gift codes.** These are single-use codes for testers and friends, minted from inside the container rather than through an admin endpoint I'd then have to secure.

Credits and payments have since moved out into **creditcore**, a shared credits and payments service. Future products can reuse the same ledger and Stripe setup instead of each building their own.

## Shipping It

Everything ships as Docker images built by GitHub Actions on a version tag and runs on my own VPS behind a reverse proxy. There's also a small marketing site at claig.app with pricing, terms and a privacy policy.

Getting through Chrome Web Store review taught me a few things. The main one: you can't pin your own extension ID with a manifest `key` on a public listing. The store assigns the ID, and that ID then has to be used everywhere: CORS on the server, and the website's link to the extension.

## Conclusion

claig started as a way to stop dreading cover letters and turned into my first product with real payments, a store listing and production infrastructure. Some things I'd like to add next:

1. A LinkedIn scraper. It's stubbed out, but LinkedIn's markup is a moving target.
2. A retention limit on the local history.
3. More control over length and tone for each letter.
