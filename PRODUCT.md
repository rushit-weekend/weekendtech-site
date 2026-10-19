# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two primary audiences, weighted roughly equally:

- **Founders and small-business owners**, often non-technical or semi-technical, who need a product built, a half-built product rescued, or a live product maintained. They are comparing studios before reaching out and need to understand the offer and trust the people behind it.
- **Product and technology leads at established companies** (heads of product, CTOs, IT managers) who are outsourcing a build or adding AI to an existing product. They need enterprise-grade credibility: clear commitments, plain process, and confidence the studio can work inside their codebase and constraints.

Clients are in India, Australia, New Zealand, Singapore, the United Kingdom and the UAE. Many work across time zones from Mumbai.

## Product Purpose

weekendtech.org is the marketing site for Weekend Tech LLP, a software studio in Mumbai. Its job is to explain what the studio does, earn trust, and turn the right visitors into project enquiries via the contact form or hello@weekendtech.org. Success is qualified enquiries from either audience.

## Positioning

"Serious software, shipped with weekend energy" (internal positioning line from the brand guide, currently used as the hero headline). "Weekend" is the energy of a passion project, shipped quickly and made properly; "tech" is the craft underneath it.

Concrete differentiators the site states today:

- A written scope, a fixed price and an agreed launch date before work starts.
- A working build to try every week, with a short update (what shipped, what's next, what's blocked).
- Clients talk directly to the engineers writing their code, not an account manager.
- One team across app, API and admin panel, so the pieces fit together.

## Operating Context

Visitors arrive evaluating a vendor. The path is: understand the offer, see how a build runs, check the studio's background, then send a short enquiry. The form asks for name, work email, the kind of help needed (platform build, retainer, rescue, not sure), a line about the product, and an optional company. Replies come the same working day.

## Capabilities and Constraints

Offers:

- **Platform builds:** fixed price, agreed launch date, weekly builds, release to App Store, Play Store or the client's domain.
- **Development retainers:** monthly, agreed hours, same engineers month to month.
- **Rescue work:** written audit of code and infrastructure, a fixed plan and price to launch, no rewrite unless needed.

Capabilities: mobile apps (iOS, Android), web products, backend and APIs, and AI features.

**Enterprise AI is a growing core offer** (agents, AI added to existing codebases, AI products) and should get more weight on the site than its current place as one capability among four. How it is presented (its own offer, section or page) is undecided.

The studio's social channel with educational and experimental projects is not part of the site's scope for now.

Technical: static site, no build step. `docs/` is served as-is by GitHub Pages from `main`; every push to `main` goes live. The contact form posts to a Google Apps Script web app (`apps-script/contact-form.gs`).

## Brand Commitments

The brand guide (`WEEKENDtech Brand Guide.pdf`) and logo pack (`WEEKENDtech-logo/`) are binding:

- Name: Weekend Tech (legal: Weekend Tech LLP). The wordmark is WEEKEND (800, Royal Blue) + tech (300, Vivid Orange) with no space; always use the supplied files, never retype it.
- Palette: Royal Blue #1E40AF, Vivid Orange #F26A1B, Deep Navy #0F1B3D, White, plus the guide's supporting colours. Orange stays near 10% of a page.
- Typeface: Plus Jakarta Sans for everything; JetBrains Mono for code and technical values. The heavy-next-to-light headline move is used at most once per page.
- Personality: friendly (not childish), fast (not rushed), crafted (not fussy), credible (not stiff or jargon-heavy). Plain language.

Copy rules that override the brand guide:

- Never describe the team's size ("small team", "small senior team" or similar).
- Never promise fixed timelines ("6–10 weeks", week-numbered steps, "live in N weeks"). Timelines and launch dates are agreed per project, in writing. Cadence words like "weekly builds" are fine.

## Evidence on Hand

- Industries shipped in: logistics, travel, fintech, events.
- Client countries: India, Australia, New Zealand, Singapore, United Kingdom, UAE.
- Brand assets: `docs/assets/` (wordmarks, app icon, favicons) and `WEEKENDtech-logo/`.

**No nameable clients, client logos, case studies, screenshots or testimonials exist yet.** Future work must not invent or imply any, and must not use placeholder logos, quotes or project numbers presented as real.

## Product Principles

1. **Commitments over adjectives.** Show what the client gets in writing (scope, price, date, weekly builds) instead of claiming quality.
2. **Only promise what holds every time.** No team sizes, fixed durations or claims the studio can't keep on every project.
3. **Credible to a CTO, approachable to a founder.** Every section should work for both audiences without splitting into two sites.
4. **Honest about proof.** Until real client evidence exists, credibility comes from process, specifics and directness, never fabricated social proof.

## Accessibility & Inclusion

Target WCAG 2.2 AA everywhere (from the brand guide): 4.5:1 for normal text, 3:1 for text 24px and up (or 18.66px bold) and for UI outlines and icons. Vivid Orange on white (3.1:1) is for the logo and 24px+ text only; use Deep Orange #C2410C for smaller orange text.
