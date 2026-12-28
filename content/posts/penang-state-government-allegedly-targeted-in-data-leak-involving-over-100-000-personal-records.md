---
title: Penang State Government Allegedly Targeted in Data Leak Involving Over
  100,000 Personal Records
date: 2026-12-28
category: TIA
byline: By Ramprakash Rabindran, Cyber Threat Intelligence Analyst
summary: A cybercriminal forum user claims to be selling personal information
  linked to over 100,000 applicants associated with Penang State Government
  services. The alleged dataset includes Malaysian identity card numbers,
  contact details, and administrative records, but the breach remains
  unconfirmed.
tags:
  - Data Sale
  - Data Breach
what: >-
  On 27 December 2026, a threat actor identified as Chlor P allegedly advertised
  a database containing 100,014 applicant records associated with the Penang
  State Government.


  According to my analysis, the listing also claims to contain 2,861 customer records, 47 administrative accounts, and 323 iptrack user records. However, the authenticity of the data and the alleged breach have not been independently confirmed.
why: If genuine, the exposed information could be misused for identity theft,
  impersonation, phishing, and financial fraud. The alleged inclusion of
  Malaysian identity card numbers (MyKad) is particularly concerning because
  criminals could potentially use these details to impersonate individuals
  during identity verification.
mitre_attack:
  applicable: false
affected_versions:
  applicable: false
fixed_versions:
  applicable: false
iocs:
  applicable: false
placeholder: false
draft: false
---
## Threat Overview

On 27 December 2026, a cybercriminal forum user identified as "Chlor P" allegedly advertised a dataset containing personal information associated with Penang State Government services in Malaysia.

According to threat intelligence reporting from SOCRadar, the advertised dataset reportedly contains more than 100,000 applicant records, including Malaysian identity card numbers (MyKad), contact information, and administrative records.

The listing also claims to contain customer information, administrative accounts, and records associated with an internal system identified as iptrack. However, the Penang State Government has not publicly confirmed the alleged breach. The authenticity of the advertised information remains unverified.

## Threat Intelligence Details

| Category              | Details                            |
| --------------------- | ---------------------------------- |
| Threat Actor          | Chlor P (Unverified)               |
| Targeted Region       | Malaysia (Penang)                  |
| Targeted Sector       | Government / Public Administration |
| Targeted Organization | Penang State Government (Alleged)  |
| Incident Status       | Unconfirmed                        |

## Attack Details

According to our team's investigation in DarkWeb, the threat actor allegedly advertised a database containing personal and administrative information associated with Penang State Government services.

The claimed dataset includes:

* **100,014 Applicant Records:** Including approximately 100,013 unique Malaysian identity card numbers.
* **2,861 Customer Records:** Reportedly containing customer contact information.
* **47 Administrative Accounts:** Allegedly associated with administrative functions.
* **323 iptrack User Records:** Reportedly associated with an internal system.
* **Additional Information:** Job sheets, GPS check-in records, and client company details.

The forum listing reportedly includes sample records intended to demonstrate possession of the information.

However, the presence of sample data does not independently establish that a government system was compromised. No confirmed intrusion method, exploited vulnerability, or technical evidence of unauthorized system access has been disclosed.

## Impacts

If the alleged dataset is genuine, the potential consequences include:

* **Identity Theft:** Criminals could misuse personal information to impersonate Malaysian citizens.
* **Financial Fraud:** Exposed identity details could support fraudulent account registrations and financial applications.
* **Phishing Attacks:** Criminals could use personal information to create convincing scam messages.
* **Privacy Risks:** Sensitive personal and contact information could be exposed without authorization.
* **Government Security Concerns:** If administrative records were compromised, the incident could raise concerns about the protection of government-managed information.

These remain potential risks rather than confirmed consequences.

## Recommendations

### Organizational Controls

* Monitor official announcements from the Penang State Government and Malaysian cybersecurity authorities.
* Investigate the alleged exposure before classifying it as a confirmed data breach.
* Review security policies governing access to sensitive citizen information.

### Technical Controls

* Review access logs for unusual activity involving systems that store personal information.
* Strengthen authentication and access controls for administrative accounts.
* Monitor for suspicious access attempts and unusual data transfers.
* Ensure sensitive personal information is securely stored and access is restricted.

### People Controls

* Educate employees and citizens about phishing and identity impersonation risks.
* Remind users not to disclose sensitive personal information to unverified parties.
* Encourage individuals to report suspicious messages or unauthorized account activity.

## My Perspective as a CTI Analyst

From a Cyber Threat Intelligence perspective, this incident highlights the importance of verifying cybercriminal claims before treating them as confirmed security breaches.

The alleged exposure of more than 100,000 applicant records is concerning, particularly because the dataset reportedly contains Malaysian identity card numbers and personal information. Such information could potentially support identity theft, impersonation, and financial fraud if the claims are genuine.

However, the existence of a criminal forum listing does not automatically mean that the targeted organization has experienced a security breach. At this stage, I would classify this incident as an unverified data exposure claim requiring further investigation and continuous monitoring.

Organizations should prioritize protecting sensitive personal information, reviewing access controls, and monitoring for suspicious activity. Most importantly, threat intelligence should clearly distinguish between reported claims and verified incidents to prevent unnecessary panic and misinformation.

## Glossary

| Term                                      | Simple Explanation                                                                            |
| ----------------------------------------- | --------------------------------------------------------------------------------------------- |
| Data Breach                               | An incident where sensitive information is accessed or exposed without permission.            |
| MyKad                                     | Malaysia's national identity card used to identify citizens.                                  |
| KYC (Know Your Customer)                  | A process used by organizations to verify someone's identity.                                 |
| Personally Identifiable Information (PII) | Personal details that can identify an individual, such as their name or identity card number. |
| Dark Web / Criminal Forum                 | Online spaces where stolen information may be advertised, exchanged, or sold.                 |

## References

* [SOCRadar - Global Cyber Threat Intelligence](https://platform.socradar.com/)
* [VECERT Radar - Original Threat Intelligence Report](https://x.com/vecertradar/status/2137020130026524895)
