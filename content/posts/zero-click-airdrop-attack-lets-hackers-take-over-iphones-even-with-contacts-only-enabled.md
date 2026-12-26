---
title: Zero-Click AirDrop Attack Lets Hackers Take Over iPhones Even With
  Contacts Only Enabled
date: 2026-12-25
category: TIA
byline: By Ramprakash Rabindran, Cyber Threat Intelligence Analyst
summary: A zero-click AirDrop attack reportedly allowed attackers to compromise
  an iPhone without user interaction, despite AirDrop being restricted to
  “Contacts Only,” raising concerns about the effectiveness of existing security
  protections.
tags:
  - Zero-Click Exploit
  - AirDrop Vulnerability
what: A zero-click AirDrop attack reportedly allowed hackers to take control of
  an iPhone without the user clicking anything or accepting a file, even when
  AirDrop was set to "Contacts Only."
why: Hackers may exploit this weakness to secretly access iPhones, steal
  personal information, spy on users, or gain control of devices without the
  owner's knowledge.
mitre_attack:
  applicable: true
  content: T1203 Exploitation for Client Execution (suggested mapping)
affected_versions:
  applicable: true
  content: iOS 27.3
fixed_versions:
  applicable: true
  content: iOS 27.3.1 (released December 21, 2026)
iocs:
  applicable: false
placeholder: false
draft: false
---
## Severity

High

## Targeted Region

* Global (potential exposure)
* No specific targeted region identified.

## Targeted Sector

* Apple iPhone users
* No specific industry or sector identified.

## Attack Vector

* Exploitation of AirDrop certificate validation vulnerability (CVE-2026-114015).
* Nearby attacker impersonates a trusted Apple device.
* Malicious PDF automatically accepted without user interaction.
* Exploitation of additional iOS vulnerabilities to gain device control.

## Attack Technique

1. **Certificate Exploitation:** Attacker exploits CVE-2026-114015 to bypass certificate validation.
2. **Device Impersonation:** Attacker tricks AirDrop into recognizing their device as belonging to the victim.
3. **Zero-Click File Delivery:** AirDrop automatically accepts and opens a malicious PDF.
4. **Code Execution:** The malicious PDF exploits vulnerabilities in the document viewer.
5. **Privilege Escalation:** Additional vulnerabilities allow the attacker to gain higher-level access and control the iPhone.

## Reference

https://cybersecuritynews.com/zero-click-airdrop-attack/
