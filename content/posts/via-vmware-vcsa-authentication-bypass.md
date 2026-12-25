---
title: "VMware VMSA-2026-0012 - reading the advisory before you patch"
date: "2026-12-21"
category: "VIA"
byline: "By Ramprakash Rabindran, Cyber Threat Intelligence Analyst"
summary: "An authentication bypass in vCenter Server. The useful questions are which builds are affected, whether the management plane is reachable, and what to do in the window before the maintenance slot."
tags:
  - VMware
  - Virtualisation
  - Patch management
placeholder: true
draft: false
what: "VMware published VMSA-2026-0012 for an authentication bypass in vCenter Server. An attacker who can reach the management interface can obtain administrative access without a valid credential."
why: "vCenter is the control plane for the virtual estate: whoever holds it can clone, encrypt or delete every guest on the cluster. For most clients the management plane is reachable from a user VLAN or the VPN pool, so this is an exposure question before it is a patching task."
mitre_attack:
  applicable: true
  content: |
    T1190 Exploit Public-Facing Application
    T1078 Valid Accounts
affected_versions:
  applicable: true
  content: |
    vCenter Server 8.0 before 8.0 U3b
    vCenter Server 7.0 before 7.0 U3t
fixed_versions:
  applicable: true
  content: |
    8.0 U3b (build 24022515)
    7.0 U3t (build 24022822)
iocs:
  applicable: false
  content: ""
---

*Sample entry. Replace this with a real VIA from the CMS.*

VMware has published VMSA-2026-0012 covering an authentication bypass in vCenter Server. Before the change request goes in, four things are worth checking.

## 1. Are you in the affected range

Take the build number from the appliance itself, not from the inventory spreadsheet. Version records drift, and a vCenter that was patched out of band six months ago will still show its old version in half the tools that report on it.

## 2. Is the management plane reachable

An authentication bypass on a management interface that only the jump host can reach is a different risk from one exposed to a flat internal network. Ask for the actual network path, and check whether the appliance is reachable from any user VLAN or VPN pool.

## 3. What the window looks like

If patching means a maintenance slot next week, the interim controls matter: restrict management access to named hosts, put authentication in front of the UI, and watch for new administrative sessions in the logs. These are not fixes, they are time.

## 4. What the client hears

One page: what the advisory says, whether they are exposed, what happens next and when. No CVSS lecture. The person reading it is deciding whether to wake someone up.
