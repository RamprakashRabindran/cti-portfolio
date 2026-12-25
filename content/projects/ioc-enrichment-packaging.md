---
title: IOC enrichment and packaging
summary: A repeatable way to turn a vendor IOC list into a client pack that separates what has been corroborated from what has not.
context: TechLab · 2026
order: 2
tags:
  - IOC
  - YARA
  - MISP
  - Python
link: ""
pdf: ""
image: /covers/ioc-enrichment-packaging.svg
placeholder: true
gallery: []
---

**The problem.** Client IOC packs often arrive as a flat list of hashes with no note on where each value came from. Analysts on the other side either block everything or trust nothing, and neither is a good night.

**What I built.** An enrichment pass that takes the vendor list, checks each indicator against the sources available, and produces a pack that marks every value as corroborated or uncorroborated. On one 66-hash pack, nine values could be corroborated from independent sources; the other 57 stayed in the appendix, clearly flagged as unverified.

**Why it matters.** The pack is honest. Clients get the blocklist they asked for plus an explicit statement of confidence, which is what an incident responder needs at 2am.
