---
title: Proof-of-exposure lab
summary: An isolated lab for checking whether a vulnerability is actually exploitable on a given build, so an advisory can say more than "patch it".
context: Personal · 2026
order: 5
tags:
  - Home lab
  - Vulnerability management
  - Kali
  - VirtualBox
link: ""
pdf: ""
image: /covers/proof-of-exposure-lab.svg
placeholder: true
gallery: []
---

**The problem.** A CVSS score tells you how bad a flaw could be. It does not tell you whether this build, behind this firewall, is reachable.

**The setup.** VirtualBox on an isolated host-only network, Kali as the attacker box, deliberately vulnerable targets. Everything runs offline and nothing touches production or a client network.

**What I am building towards.** An exposure section in client advisories: the vendor's claim, the version check, and a recorded reproduction where one is safe and authorised to produce. Written authorisation first, and Malaysian law (Act 563) in mind before anything is tested.
