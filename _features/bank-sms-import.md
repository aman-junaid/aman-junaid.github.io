---
title: Bank SMS import
description: Turn bank messages into drafts you can check, correct, and approve before they count toward your spending.
action: Review an SMS draft
order: 6
---
## Find transactions in bank messages

Sign in to MET and open **Settings → SMS Import**. Review the permission request and allow SMS access if you want MET to read transaction messages. Choose the date range to check. You can enable automatic import or tap **Check for new SMS** in **SMS Review**.

In this demo, a bank message for ₹485 at Maple Cafe appears as a pending expense. It starts counting toward spending when you approve it.

{% include tutorial-screenshot.html screen="sms-review" alt="SMS Review shows a pending ₹485 Maple Cafe expense with Review details and Approve actions" caption="A fictional bank message becomes a draft for review." %}

## Check the draft against the message

Tap **Review details**. Compare the amount, date, account, and transaction type with the original SMS. Correct the category and description if needed. If you already entered the purchase, discard the duplicate draft.

{% include tutorial-screenshot.html screen="sms-draft" alt="Review transaction sheet showing the ₹485 Maple Cafe lunch, category, original SMS, and approval options" caption="Open Original SMS to check the details. Save for later keeps the draft pending." %}

If you use **Cloud sync**, synced SMS records include the original message, sender, and review status. [See what Cloud sync includes]({{ '/apps/met/guides/cloud-sync/' | relative_url }}).

[Follow the bank SMS import guide]({{ '/apps/met/guides/sms-import/' | relative_url }}).
