# Hype Engine: Winning the Easygo x KICK Mini Hackathon

*One day, fifty-odd engineers, one stream overlay*

## Introduction

On Saturday the 1st of August I took part in the Easygo x KICK Mini Hackathon alongside Upnishadd Ksharma and Sahil Joshi. The room was full of about 50 other software professionals, and the competition was genuinely tough. We came away winning Challenge 1, which I'm still pretty chuffed about.

![On stage with the winners' cheque at the Easygo Mini Hackathon](/articles/easygo-hackathon.jpg)

The brief was simple to say and hard to do well in a day:

> How might we build a real-time overlay or companion UI that enhances a live KICK stream?

## The Idea

We built **Hype Engine**. The core idea is a communal Hype bar that fills up as viewers engage with a live stream: chatting, following, subscribing, gifting subs and sending KICKs. When the bar fills, a reward is drawn and revealed to everyone watching at the same time.

We tried to make the incentives line up for all three parties involved:

- **KICK** gets retention, watch time and more subscriptions.
- **The streamer** gets a repeatable live event that pulls lurkers into chat.
- **The viewer** gets free entry, visible progress, and a reason to stick around for the draw.

One rule we were firm on was that paying alone never gets you an entry. You have to be present and have made at least one free contribution. Support on top of that can only nudge your odds within a hard cap:

```text
1 free base + up to 1 loyalty + up to 2 paid support = 4 maximum weight
```

## Three Surfaces, One Engine

Everything runs off one authoritative engine per channel, which drives three synced surfaces:

1. **The Viewer overlay.** A browser extension that draws the Hype bar, live events and the prize chest reveal directly over the real KICK player. It works out the channel from the URL, so it follows you as you click between creators.
2. **The Streamer control room.** A private dashboard with live state, pause/resume, goals, the draw, and participant odds.
3. **Dev tooling.** A console that exercises the real API paths in isolation, so we could demo a full cycle on stage and restore the live state afterwards.

All the scoring happens on the server. The engine verifies the signature on every KICK webhook against the exact raw body, keeps durable state in PostgreSQL, and fans updates out over Redis to SSE and WebSocket clients. The overlay can't change anything, which is what you want when the thing deciding prizes is sitting in a stranger's browser.

## KICK Signal: The Wildcard

On top of the main challenge there was a wildcard "build anything" challenge, and this is the piece I'm most proud of. **KICK Signal** is a private panel for the streamer that reads the room and coaches them in real time.

Every 15 seconds the engine works out a few things over a rolling five-minute window:

- chat messages per minute and unique active chatters
- the most used emote (shown with the real emote image)
- new follows, subs and KICKs
- momentum: `low`, `rising`, `high` or `falling`, based on how the latest window compares to the ones before it
- the highest-energy moment of the session so far

Whenever something notable happens (momentum flips, a new peak is hit, or a 60 second cooldown runs out), those numbers go to Claude, and back comes one short, actionable sentence for the streamer. Things like *"Momentum is falling, try asking chat a quick question."*

Later in the day I added chat sentiment. A second Claude call classifies the overall mood of recent chat as positive, neutral, negative or mixed, with a short summary shown inline on the panel. The coaching call then takes that into account, because a souring chat is usually the most important thing for a streamer to know about.

## Doing It Properly

I didn't want KICK Signal to be a demo mockup, so a fair chunk of the day went into making it safe to actually run:

- **Privacy.** The coaching call only ever sees computed numbers, never raw chat. The sentiment call does see message text, but with no usernames attached, capped at 50 messages and no older than 90 seconds. That text lives in memory only, and only while a streamer actually has the panel open. It is never written to the database or returned by any route.
- **Prompt injection.** Chat is untrusted, user-written text being fed to an LLM, so the sentiment prompt treats it strictly as data. Responses must come back as strict JSON with a valid label or they're thrown out.
- **Rate limiting.** Each channel has a 60 second cooldown, and there is also a global ceiling of 120 Claude calls an hour across every channel. A bug or a stuck timer can't quietly burn through the API key.
- **Graceful failure.** Each call has an 8 second timeout. If Claude is down, slow or unconfigured, the panel falls back to rule-based prompts, and sentiment shows as "unknown" rather than a guess.
- **A real deploy path.** The engine and web app ship as Docker images through a GitHub Actions release workflow, with a runtime-configurable engine URL and a CORS allowlist, so it runs on a VPS rather than only on my laptop.

It wasn't all smooth sailing. At one point the Signal panel was stuck in an infinite re-render loop (React error #301), which is a special kind of panic with a demo coming up.

## Conclusion

Winning was a lovely bonus, but the best part was building something real with a great team in a single day. Huge thanks to Upnishadd and Sahil, and to Easygo and KICK for running the event.

If I took Signal further, I'd want to:

1. Track which coaching prompts the streamer actually acts on, and whether engagement improves afterwards.
2. Let streamers tune the coaching tone and how often it fires.
3. Move the engine to one ordered command stream per channel, so it can scale beyond a single writer instance.
