---
title: Advisory automation pipeline
summary: A drafting workflow that turns a vendor bulletin into a client-ready VIA in minutes, with affected versions, fixed versions and the distribution list already in place.
context: TechLab · 2026
order: 1
tags:
  - Automation
  - Python
  - CTI writing
  - Gmail API
link: ""
pdf: ""
image: /covers/advisory-automation-pipeline.svg
placeholder: true
gallery: []
---

**The problem.** A vendor bulletin lands at 09:00 and four client accounts expect a VIA before lunch. Retyping sections by hand is where version rows and affected-product lists go wrong, and clients are the ones who find the mistakes.

**What I built.** A template-driven pipeline. It pulls the advisory, fills the fixed sections (summary, severity, affected and fixed versions, ATT&CK mapping, references), runs a coverage check against advisories already sent to that client, then drafts the mail.

**What changed.** Drafting time per advisory dropped from about 40 minutes to under 10. The version table is generated from the source advisory rather than retyped, which removed the class of error clients kept replying about.

- Template: one source of truth for section order, so every advisory reads the same way
- Coverage check: stops a client receiving the same CVE twice
- Draft, not send: the analyst still reads it before it leaves
