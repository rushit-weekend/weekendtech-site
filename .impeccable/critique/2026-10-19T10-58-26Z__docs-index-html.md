---
target: docs/index.html
total_score: 23
max_score: 32
na_heuristics: 7,10
p0_count: 0
p1_count: 3
target_identity: "file:/Users/personal/Developer/WebProjects/weekendtech-site/docs/index.html"
target_fingerprint: "sha256:90aa2fb3a7da99dac697e56e531c9d4e06264a3abb302f5831a164acfd77a613"
target_path: /Users/personal/Developer/WebProjects/weekendtech-site/docs/index.html
timestamp: 2026-10-19T10-58-26Z
slug: docs-index-html
closed: true
---
Method: dual-agent (A: design review · B: detector)

## Design Health Score: 23/32 (Good, 72%); n/a: 7, 10
1 Visibility 3 · 2 Real world 3 · 3 Control 3 · 4 Consistency 3 · 5 Error prevention 2 · 6 Recognition 3 · 7 n/a · 8 Minimalist 3 · 9 Error recovery 3 · 10 n/a

## Design Specificity Verdict
Hero is ownable (heavy/light headline, royal panel + orange band from the logo). Below the fold is category-interchangeable: 3 icon cards with ticks, 2x2 icon tiles, 4-step row, pills, boxed form. The differentiator (weekly build + what shipped/next/blocked update) is a one-word stat. Detector: 4 CLI + 1 browser finding, all false positives (large-text orange contrast, band/section padding measured fine, brand-pinned font).

## Priority Issues
- [P1] Honeypot named `company` (docs/index.html .hp; apps-script/contact-form.gs:26 returns ok:true when filled). Browser autofill can fill it, silently dropping a real enquiry while the UI shows success. Fix: rename trap to a non-autofill name in HTML, main.js, Apps Script. /impeccable harden
- [P1] No direct enquiry path: mobile CTA hidden in closed menu, form ~5,600px down; both hero CTAs scroll to other sections. Fix: hero primary "Start a project" -> #contact, CTA after #process, compact CTA in mobile header. /impeccable layout
- [P1] Enterprise AI invisible: 4th capability tile only; absent from hero, offers, nav, #kind select. Fix: #kind option + hero mention minimum; own section (agents, AI in existing codebases, limits, data handling). /impeccable shape
- [P2] Hero facts panel filler ("Weekly / 3 ways / 6 countries"; band "fixed-price builds" misdescribes retainers). Fix: show the three commitments. /impeccable distill
- [P2] Below-fold sections generic; differentiator not shown. Fix: sample weekly-update card or scope outline, labelled as example format. /impeccable bolder

## Persona Red Flags
Jordan: unexplained "platform build"/"retainer", no pricing shape, hero CTAs lead to reading. Sam: open mobile menu doesn't contain focus; failed send polite-only, focus not moved; "in numbers" label vs "Weekly". Casey: ~7 screens to the form, no persistent CTA, 360px-min panel. CTO: nothing on IP/NDA/security/data handling, stack, existing-codebase work; "named team" never shown. Rescue founder: no sample audit, no audit start time.

## Minor Observations
14px tick commitments smaller than descriptions; sticky "What we build" head never sticks; process intro leads with caveat; success state could repeat same-day + next step; footer lacks email/LinkedIn; large gap under hero CTAs at 1440.

## Questions
Weekly build as centrepiece? Enterprise AI as offer vs capability? Named engineers as trust without team size? Self-select paths (idea vs codebase)?
