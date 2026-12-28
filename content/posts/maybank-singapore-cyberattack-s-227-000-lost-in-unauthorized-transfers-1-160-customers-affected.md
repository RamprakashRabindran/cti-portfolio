---
title: "Maybank Singapore Cyberattack: S$227,000 Lost in Unauthorized Transfers,
  1,160 Customers Affected"
date: 2026-12-28
category: TIA
byline: By Ramprakash Rabindran, Cyber Threat Intelligence Analyst
summary: Maybank Singapore has temporarily suspended its web banking services
  following a cybersecurity incident affecting approximately 1,160 customers.
  Unauthorized transfers totaling S$227,000 were recorded across 138 customer
  accounts, with the bank promising to reimburse those affected.
tags:
  - Unauthorized Access
  - Account Takeover
what: On 24 December 2026, Maybank Singapore detected unusual activities and
  unauthorized transactions involving customer accounts on its Maybank2u SG web
  banking platform. Approximately 1,160 customers were affected, including 138
  who experienced unauthorized fund transfers totaling S$227,000. The bank
  subsequently restricted web banking access on 25 December while investigations
  continued.
why: This causes reputational and customer-trust impact for a systemically
  important regional lender and one outlet described it as potentially the first
  Singapore bank incident involving actual financial loss. Although the exact
  attack method remains unknown, the incident demonstrates how suspicious
  banking activity can lead to financial losses, service disruptions, and
  reduced customer confidence.
mitre_attack:
  applicable: false
affected_versions:
  applicable: false
fixed_versions:
  applicable: false
iocs:
  applicable: false
placeholder: true
draft: false
---
## Threat Overview

Maybank Singapore has confirmed a cybersecurity incident affecting its Maybank2u SG web banking platform. On 24 December 2026, the bank detected unusual activities and unauthorized transactions involving several customer accounts. Approximately 1,160 customers were affected, including 138 who experienced unauthorized fund transfers totaling S$227,000.

As a precautionary measure, Maybank temporarily suspended access to its web banking platform on 25 December 2026. The bank has confirmed that affected customers will be reimbursed for unauthorized financial losses. Investigations are ongoing in consultation with Singapore's financial regulator, cybersecurity authorities, and law enforcement agencies.

## Threat Intelligence Details

| Category              | Details                           |
| --------------------- | --------------------------------- |
| Threat Actor          | Unknown                           |
| Targeted Region       | Singapore                         |
| Targeted Sector       | Banking and Financial Services    |
| Targeted Organization | Maybank Singapore                 |
| Incident Status       | Confirmed - Investigation Ongoing |

## Attack Details

Maybank Singapore identified suspicious activities and transactions involving customer accounts on 24 December 2026.

The incident affected its Maybank2u SG web banking platform, resulting in unauthorized financial transactions.

The bank reported the following:

* Approximately 1,160 customers experienced unauthorized account activity.
* 138 customers suffered unauthorized fund transfers.
* Total unauthorized transfers amounted to S$227,000.
* Web banking access was temporarily suspended from 25 December 2026.
* Mobile banking, debit and credit cards, and ATM services remained available.

To reduce further financial risks, Maybank introduced temporary restrictions on online fund transfers.

* Transaction limits for selected payment services, including FAST Transfer, PayNow, and overseas transfers, were reduced to S$800.
* Daily online fund transfer limits were also temporarily reduced to S$50,000.
* The bank strengthened fraud monitoring and introduced additional security precautions while investigating the incident.

The exact cause of the incident and the identity of those responsible have not been disclosed.

## Impacts

* **Financial Losses:** Unauthorized fund transfers totaling S$227,000 affected 138 customers.
* **Customer Account Security:** Approximately 1,160 customers experienced unauthorized activities involving their banking accounts.
* **Banking Service Disruption:** Temporary suspension of web banking services affected customers who relied on the platform.
* **Customer Confidence:** The incident could raise concerns about the security of online banking services.
* **Fraud and Impersonation Risks:** Criminals could attempt to exploit the situation by sending fraudulent messages offering assistance with restoring banking access.

## Recommendations

### Organizational Controls

* Review online banking security procedures and fraud prevention measures.
* Strengthen monitoring of unusual financial transactions.
* Establish clear communication channels to inform customers about cybersecurity incidents.
* Review incident response procedures to minimize financial losses and service disruptions.

### Technical Controls

* Implement stronger authentication and identity verification measures.
* Monitor unusual login attempts and suspicious fund transfers.
* Apply transaction limits and additional verification for high-risk transfers.
* Review account activity logs to identify potential unauthorized access.

### People Controls

* Encourage customers to regularly review their banking transactions.
* Remind customers never to share passwords, PINs, or one-time passwords.
* Educate users about phishing messages and individuals impersonating bank representatives.
* Advise customers to contact their bank immediately when suspicious transactions are detected.

## My Perspective as a CTI Analyst

From a Cyber Threat Intelligence perspective, the Maybank Singapore incident highlights the importance of protecting digital banking services against unauthorized financial transactions. What makes this incident particularly concerning is that approximately 1,160 customers experienced unauthorized account activity with 138 suffering financial losses totaling S$227,000. Although the exact attack method has not been disclosed, the incident demonstrates how cybersecurity threats can directly affect customers and disrupt essential financial services.

Maybank's decision to temporarily suspend web banking access and introduce stricter transfer limits highlights the importance of taking immediate action when suspicious activity is detected. Another concern is the possibility of follow-up scams, where criminals impersonate bank representatives and offer assistance with restoring banking access.

Organizations in the financial sector should prioritize stronger authentication, transaction monitoring, fraud detection, and customer awareness. At this stage, the incident is confirmed, but the responsible threat actor and technical attack method remain unknown.

## Glossary

| Term                     | Simple Explanation                                                             |
| ------------------------ | ------------------------------------------------------------------------------ |
| Cyberattack              | An attempt to gain unauthorized access to or disrupt digital systems.          |
| Unauthorized Transaction | A financial transaction made without the account owner's permission.           |
| Account Takeover         | When someone gains unauthorized control of another person's online account.    |
| Phishing                 | A scam where criminals impersonate trusted organizations to steal information. |
| OTP (One-Time Password)  | A temporary security code used to verify a login or transaction.               |

## References

* [Maybank Singapore - Official Security Notice](https://www.maybank2u.com.sg/en/personal/about_us/important-notices/2026/update-temporary-unavailability-maybank2u-online-banking.page)
* [Reuters - Maybank Restricts Web Banking After Cyberattack](https://www.reuters.com/world/asia-pacific/malaysias-maybank-restricts-web-banking-singapore-after-cyberattack-2026-12-28/)
* [Channel NewsAsia - Maybank Singapore Cybersecurity Incident](https://www.channelnewsasia.com/singapore/maybank-cyber-breach-227000-unauthorised-fund-transfers-6738401)
* [The Straits Times - Maybank Singapore Cyberattack](https://www.straitstimes.com/singapore/maybank-singapore-cyberattack-what-customers-need-to-know)
