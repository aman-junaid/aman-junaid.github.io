---
title: Set up MET Cloud sync
description: Sync your records across Android devices, check what has uploaded, and restore your data on a new phone.
category: Data & care
reading_time: 3
order: 7
---
## How Cloud sync helps you recover your expenses

When Cloud sync is enabled, MET saves your entries on your phone and sends supported changes to your MET cloud account when it can connect. Other synced Android devices on the same Google account can receive those changes. For example, once a grocery expense finishes uploading, you can recover it from the cloud if your old phone is lost or replaced. Your most recent offline expenses become recoverable from the cloud after they upload.

The cloud copy reflects synced edits and deletions. If you delete an expense and the deletion syncs, that expense is removed from the active cloud copy too. A separate [ZIP backup]({{ '/apps/met/guides/backup-and-restore/' | relative_url }}) keeps a snapshot from the day you made it, which is useful before a bulk edit or when you want to keep an older copy.

## Enable Cloud sync

1. Open **Settings → Connect & import** in MET and sign in with Google. Choose the account you want to use on your other devices.
2. Open **Cloud sync** and check the email under **Signed in as**.
3. Tap **Enable sync**, review **What will sync?**, and confirm. Give the first sync time to finish, especially if you have receipt photos.

MET syncs transactions, accounts and card settings, categories, labels, budgets, schedules, trackers, and logs. If you use receipt photos or SMS import, sync also includes photos and imported SMS records, including the original message, sender, and review status. MET Assistant conversations, Assistant memory, and notifications stay on your device.

## Check recent changes

Open **Cloud sync** to check the account, last accepted batch, queued changes, and any receipt photos waiting to upload or download. Tap **Sync now** when it’s available to send pending changes and check the cloud for updates. You can keep recording expenses offline. Sync resumes when a connection is available.

Edits and deletions can carry over to other synced devices. If the same record changes in the cloud while an edit is still pending on your phone, that phone’s pending change takes priority. To stop automatic sync on this device, tap **Pause sync**. Your local records and existing cloud copy are kept.

## Restore on a new phone

1. On the old phone, confirm your latest records and any receipt photos have finished uploading.
2. On the new phone, choose **Restore from cloud** during setup if shown, or open **Settings → Connect & import → Cloud sync → Restore from cloud**.
3. Sign in with the same Google account and review the cloud record counts. **Restore and enable sync** replaces the destination device’s synced records, including its starter accounts and categories. If that phone has records you need, [save a separate file backup first]({{ '/apps/met/guides/backup-and-restore/' | relative_url }}).
4. After restoration, check your accounts, recent transactions, and monthly totals. Available receipt photos continue downloading in the background.

If MET shows no cloud records, check the Google account and confirm the old device finished syncing. If it asks for a fresh cloud copy, save any local records you need before starting a restore.

For details about what MET stores, see the [privacy policy]({{ '/apps/met/privacy/' | relative_url }}).

## Use synced records in ChatGPT

**MET Expense Tracker** is available now as a ChatGPT plugin. Once your phone has
uploaded, you can find transactions, compare spending, review budgets and scheduled
payments, and make additions or edits you approve. [Connect MET Expense Tracker
in ChatGPT]({{ '/apps/met/guides/chatgpt/' | relative_url }}).
