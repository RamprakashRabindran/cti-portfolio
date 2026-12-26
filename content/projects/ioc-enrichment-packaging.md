---
title: IOC Enrichment & Risk Assessment
summary: Developed an automated IOC enrichment solution that analyzes threat
  indicators using multiple intelligence sources, generates risk scores, and
  provides actionable insights to help SOC analysts make informed blocking
  decisions without disrupting legitimate services.
context: Company Contribution · 2026
order: 2
tags:
  - IOC
  - Risk Assessment
  - VirusTotal
  - AbuseIPDB
link: https://github.com/RamprakashRabindran/ioc_checking_automation.git
pdf: ""
image: /covers/ioc-enrichment-packaging.svg
gallery: []
placeholder: false
---
## The Problem

In cybersecurity operations, identifying a malicious IP address does not always mean it should be blocked immediately.

Security analysts often receive large lists of Indicators of Compromise (IOCs) that require further investigation before taking action.

Traditionally, analysts must manually check multiple threat intelligence platforms to determine whether an IP address is malicious, who owns it, and whether blocking it could affect legitimate services.

One major challenge is that suspicious IP addresses may belong to well-known technology providers such as Microsoft or other large enterprises.

Blocking these addresses without proper investigation could unintentionally disrupt legitimate websites, applications, or business services.

I identified an opportunity to automate IOC enrichment and provide SOC analysts with better intelligence to support their decisions.

## What I Built

I developed an Automated IOC Enrichment & Risk Assessment solution that collects and analyzes threat intelligence information from multiple sources.

Instead of manually investigating each indicator, analysts can submit a list of IOCs and receive structured enrichment results.

The automation provides the following information:

### 1. Threat Intelligence Enrichment

* **VirusTotal Detection Status:** Retrieves available detection results to identify potentially malicious indicators.
* **AbuseIPDB Abuse Confidence Score:** Provides reputation information based on reported suspicious activity.
* **Domain Information:** Identifies available domain-related information.
* **Geolocation:** Retrieves country information associated with IP addresses.
* **ASN Information:** Identifies the Autonomous System Number and network ownership.
* **Infrastructure Ownership:** Helps identify whether an IP belongs to a major technology provider or other organization.

### 2. Automated Severity Assessment

The solution generates a custom severity score based on the collected enrichment results.

This helps analysts prioritize indicators that require further investigation.

The scoring process considers available threat intelligence findings and provides a structured assessment of potential risk.

### 3. SOC Analyst Decision Support

The enriched results are designed to support Level 2 SOC analysts during threat investigations.

Rather than relying on a single malicious detection, analysts can review multiple intelligence attributes before deciding whether an indicator requires blocking or further investigation.

The automation helps analysts:

* Identify potentially malicious IP addresses.
* Review threat intelligence detection results.
* Understand IP ownership and network information.
* Prioritize high-risk indicators.
* Identify potential risks associated with blocking shared infrastructure.
* Make informed decisions based on available intelligence.

## What Changed

The automation simplified the IOC investigation process by bringing multiple intelligence sources into a single enrichment workflow.

Previously, analysts needed to investigate indicators individually across different platforms.

With the automation, multiple IOCs can be submitted together and enriched with relevant threat intelligence information.

### Key Improvements

* **Reduced Manual Investigation:** Minimized repetitive lookups across multiple intelligence platforms.

* **Faster IOC Analysis:** Enabled bulk enrichment of indicators for more efficient investigations.

* **Improved Risk Visibility:** Combined detection results, reputation scores, and infrastructure information.

* **Better Blocking Decisions:** Helped analysts assess potential business disruption before blocking suspicious IP addresses.

* **Consistent Risk Assessment:** Introduced a custom severity scoring approach to support IOC prioritization.

* **SOC Efficiency:** Provided L2 analysts with structured intelligence to support investigations and response decisions.

## Why It Matters

A malicious detection alone does not always provide enough context to justify blocking an IP address.

For example, an IP address associated with a major cloud provider may host legitimate services alongside potentially suspicious activity.

Blocking the entire address without understanding its role could affect legitimate business operations.

My automation addresses this challenge by combining threat intelligence findings with infrastructure ownership information.

This allows analysts to consider both the potential security risk and the operational impact before taking action.

## Project Impact

This project demonstrates how I applied Cyber Threat Intelligence, automation, and risk assessment principles to improve SOC investigation workflows.

By automating IOC enrichment, I reduced the need for repetitive manual research and provided analysts with more structured information for decision-making.

The solution supports a more balanced approach to security operations, where blocking decisions consider both malicious activity and potential business impact.

**The result: Faster IOC enrichment, better threat visibility, and more informed security response decisions.**
