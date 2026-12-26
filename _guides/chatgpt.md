---
title: Get ready for MET in ChatGPT
description: Prepare for the upcoming MET Expense Tracker plugin and learn how to connect, check sync freshness, and review edits.
category: Integrations
reading_time: 3
order: 8
---
The MET Expense Tracker plugin for ChatGPT is **coming soon**. You can prepare by [setting up Cloud sync]({{ '/apps/met/guides/cloud-sync/' | relative_url }}) in MET for Android and checking that your latest records have uploaded.

**Using Codex?** [MET Expense Tracker is available now in Codex]({{ '/apps/met/guides/codex/' | relative_url }}). Follow that guide to install the plugin and connect your account.

## Connect when the plugin becomes available

1. Find **MET Expense Tracker** in ChatGPT’s plugin directory and install it if prompted.
2. Open the connection setup and choose **Connect** or **Authenticate** when shown. Sign in with the same Google account listed in MET under **Settings → Connect & import → Cloud sync**.
3. Review the permissions and approve access. Start by asking which transaction dates are in the cloud and when your phone last synced.

For general help finding connection controls, see [OpenAI’s guide to connecting app accounts](https://help.openai.com/en/articles/20001494-connecting-and-managing-app-accounts-in-chatgpt).

## Start with a question

- “How much did I spend on groceries last month?”
- “Compare my spending last month with the month before.”
- “Which scheduled expenses are still unpaid this month?”

If a recent entry is missing, open **Cloud sync** on your phone, tap **Sync now** when available, and check the pending changes and last accepted batch before asking again. [See more example prompts]({{ '/apps/met/chatgpt/#capabilities' | relative_url }}).

## Review any edits before saving

If editing is available for your connection, MET may ask you to grant additional permissions. Check the proposed amount, date, account, and category before confirming an update. Approved edits update your MET records and appear on the phone after sync. To move money or pay a bill, use your bank or payment provider.

## Manage access

The plugin uses the cloud copy of your linked MET records. Its connection excludes raw imported SMS and receipt photos. To stop future access, open **Manage MET connection** and choose **Disconnect** when available. Review previously shared results in your ChatGPT conversations and see [MET’s account and data deletion guide]({{ '/apps/met/account-data-deletion/' | relative_url }}) for help revoking access or deleting data.
