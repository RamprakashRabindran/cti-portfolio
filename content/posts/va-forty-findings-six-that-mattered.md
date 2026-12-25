---
title: 'Forty findings, six that mattered: how I run a vulnerability assessment'
date: '2026-12-23'
category: Vulnerability Assessment
byline: By Ramprakash Rabindran, Cyber Threat Intelligence Analyst
summary: A scanner will hand you forty findings and no opinion. The work is deciding which six a client
  should fix this month, and being able to defend that choice in a room.
tags:
- Vulnerability assessment
- Prioritisation
- Client work
placeholder: true
draft: false
---

*Sample entry. Replace this with a real assessment write-up in the CMS.*

A vulnerability assessment is not a scan report with a cover page. The scan is the easy part; every client already owns a scanner. What they are buying is the judgement on top of it: which of these findings can actually hurt us, and in what order do we fix them.

## Start with the estate, not the findings

Before I look at a single CVE I want the estate: what is internet-facing, what is reachable from a user VLAN, what the business cannot run without on a Monday morning. A critical finding on a host nobody can reach ranks below a medium on the VPN gateway, and the report should say so in plain words.

## The six-question sort

For each finding I ask the same six things.

1. Is the affected component actually in the estate, at an affected version?
2. Can the vulnerable interface be reached, and by whom?
3. Is it being exploited in the wild, and does it appear on CISA KEV?
4. What does the attacker get if it works: a session, a file, the domain?
5. Is there a compensating control already in place, and does it hold?
6. What does the fix cost in downtime, and who signs off on that?

Six answers, six lines each. Findings that survive all six get a named owner and a date. Findings that do not survive are still in the report, with the reason they were ranked down, because a client who cannot see why something was deprioritised will assume it was missed.

## What the report looks like

- One page of decisions: fix these six, by these dates, for these reasons.
- One page of exposure: what is reachable from where, with the actual network path.
- Then the detail, one entry per finding, each with its six answers and the evidence behind them.

## What I do not do

I do not paste scanner output into a PDF and call it an assessment. Severity scores describe a vulnerability in general; they do not describe this client's estate, and treating them as if they do is how a report ends up with forty red rows and no plan.
