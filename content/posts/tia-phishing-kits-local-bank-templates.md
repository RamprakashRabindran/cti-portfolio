---
title: "Phishing kits are reselling local bank templates, not building them"
date: "2026-12-19"
category: "TIA"
byline: "By Ramprakash Rabindran, Cyber Threat Intelligence Analyst"
summary: "Commodity kits localise themselves for Malaysian and Singaporean banks within days of a campaign starting, which is why brand takedowns lag the campaign by weeks."
tags:
  - Phishing
  - Financial sector
  - APAC
placeholder: true
draft: false
what: "Commodity phishing kits sold on Telegram now ship with a template library for Malaysian and Singaporean banks, so a new campaign can re-skin itself for a local brand within days of starting."
why: "Brand-based detection and per-domain takedowns both lag a kit that changes its own branding. The durable signals sit in behaviour: credential submission to a newly registered host, and authentication that cannot be replayed from a new device."
mitre_attack:
  applicable: true
  content: |
    T1566.002 Spearphishing Link
    T1583.001 Domains
    T1585.002 Email Accounts
affected_versions:
  applicable: false
  content: ""
fixed_versions:
  applicable: false
  content: ""
iocs:
  applicable: true
  content: |
    Template paths: /maybank2u/login.php, /dbs/secure/index.html
    Kit signature: viewport meta tag order and a shared favicon hash across 40+ hosts
---

*Sample entry. Replace this with a real TIA from the CMS.*

The interesting thing about commodity phishing against Malaysian and Singaporean banks is not the phishing. It is the supply chain behind it: kits that ship with a template library and swap the bank's branding from a configuration file.

## Why it matters for defenders

A campaign that can re-skin itself in an afternoon produces a long tail of near-identical pages with different domains. Takedown requests chase individual domains, so the queue never empties.

## What actually helps

- **Detection on behaviour, not branding.** Credential submission to a newly registered domain, or a login page served from a host that is not the bank's, is a more durable signal than a page hash.
- **Customer-side friction.** Device binding and step-up authentication turn a stolen password into a dead end, which is the part the kit cannot copy.
- **Short feedback loops.** When a customer reports a page, the report should reach the fraud team the same day, and the domain list should reach the DNS or proxy team the same week.

## The CTI angle

For an advisory, the useful output is not a list of 200 domains that will be dead by Friday. It is the pattern: registration cadence, hosting provider, template reuse, and the two or three indicators that still work next month.
