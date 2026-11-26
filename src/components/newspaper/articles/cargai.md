# cargai: A Second Opinion on Every Car Listing

*For when you have twelve tabs of used cars open and no idea which one to buy*

## Introduction

Shopping for a used car means hopping between Facebook Marketplace, dealer sites and carsales, trying to remember which listing had the full service history and which one was suspiciously cheap. Half the listings are missing details, and some of the details they do have are wrong.

So I built **cargai**, a Chrome extension that reads whatever car listing you're on and helps you decide whether it's worth chasing. It's live on the Chrome Web Store.

![The cargai mascot](/articles/cargai-logo.jpg)

## What It Does

- **Add a car.** Click the extension on any listing and it's saved with its details filled in: make, model, year, kilometres, price and so on.
- **Analysis.** For each car, Claude writes a short description, a note on common issues for that year, make and model, and a buyer-focused critique of the listing.
- **Market value.** cargai estimates what similar cars actually sell for, with a price range, a confidence level and a handful of comparable listings, so you can see whether the asking price is fair.
- **Chat.** Each saved car has its own page where you can ask follow-up questions about that specific car.
- **Compare.** Pick some of your saved cars and get a direct recommendation on which one to buy, with reasoning, rather than a spec table you have to interpret yourself.

There's no signup, no login and no ads. An anonymous install ID and a credit balance are the whole account model.

## Listings Lie

The core design decision is that nothing on the page is treated as ground truth. Facebook Marketplace has no structured data at all, and sites that do have it sometimes get it wrong. The extension collects whatever structured data the page exposes (`schema.org`, JSON-LD, Open Graph) along with the visible text and sends it all as *hints*. Claude reconciles them and fills in the gaps.

## Making It Fast

The first version did everything in one Claude call, and adding a car took about a minute. Worse, the response took longer than the client timeout, so the SDK kept retrying it from scratch.

Now adding a car happens in two steps:

1. A quick call extracts just the fields, so the car is saved within seconds.
2. The extension's background worker then runs the slower analysis, and the car's page fills in when it's done.

Both steps together still cost one credit. The analysis step uses a single-use token tied to the install that paid. The server also runs Claude calls in a thread now, so one slow request can't hold everyone else up.

## Getting Real Opinions

Two things took some tuning:

- **Value, not price.** The comparison kept picking the most expensive car. The prompt now ranks on value for money and treats price as a cost rather than a sign of quality. There's also an optional budget, where going over it counts against a car rather than ruling it out.
- **Market value on a budget.** The estimate uses web search over the main car sites for the car's country. It runs on a small, fast model with a cap on searches, so it costs around a cent per car. If it fails, the car still gets its analysis.

## Structured Output

Every response comes back as structured JSON, which is great until it gets cut off at the token limit. Most of those cut-offs were borderline cases, such as a listing with a bit more to say or a comparison with one car too many. So a truncated response now gets one retry with a bigger budget before failing. Whenever a Claude call fails, the credit is refunded automatically.

## Shipping It

The extension is built with React, Vite and CRXJS, the backend with FastAPI and Python, and there's a small marketing site with pricing, terms and a privacy policy. Credit packs are sold through Stripe, using the same shared credits and payments service as my other extension, claig. Everything ships as Docker images from GitHub Actions. The extension and server share a single version number, and CI refuses a release where they don't match.

## Conclusion

cargai is the tool I wanted while car shopping: something that reads the listing for me, tells me what to worry about and gives me a straight answer. If you're hunting for a used car, give it a go on the Chrome Web Store.
