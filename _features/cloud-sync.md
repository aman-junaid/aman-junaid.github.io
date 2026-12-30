---
title: Cloud sync
description: Keep your MET records up to date across Android devices and restore them when you switch phones.
action: See what syncs
order: 2
---
## How changes reach your other devices

With Cloud sync enabled, MET saves your changes locally and uploads them when it can connect. Other devices with sync enabled on the same Google account can receive them. For example, an expense you record offline on a train becomes available on your other device and recoverable from the cloud once it uploads.

Sync includes transactions, accounts, categories, labels, budgets, and payment schedules. It also includes receipt photos and imported SMS records when you use those features. MET Assistant conversations, Assistant memory, and notifications stay on the device.

## Check what’s in the cloud

Open **Settings → Connect & import → Cloud sync** to check the signed-in account and see whether changes or receipt photos are waiting. **Pause sync** stops automatic syncing on that device and keeps both the local data and the existing cloud copy.

{% include tutorial-screenshot.html screen="cloud-sync" alt="MET Cloud sync status with a demo account, the last accepted batch, pending changes, a queued receipt photo, and Restore from cloud" caption="In this demo state, automatic sync is on and two changes and a receipt photo are waiting to upload." %}

Synced deletions remove records from the active cloud copy and carry over to other synced devices. If you want to keep the records as they are today before a bulk edit or deletion, [save a ZIP backup]({{ '/apps/met/guides/backup-and-restore/' | relative_url }}).

## Restore on a replacement phone

Confirm that recent changes and receipt photos have uploaded, then sign in to MET on the new phone with the same Google account. **Restore from cloud** replaces the destination phone’s synced records. Save a ZIP backup first if the destination already has entries you want to keep. Available receipt photos continue downloading after the records are restored.

[Follow the Cloud sync setup and restore guide]({{ '/apps/met/guides/cloud-sync/' | relative_url }}).
