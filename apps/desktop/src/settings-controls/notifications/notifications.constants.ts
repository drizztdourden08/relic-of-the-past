/* @layer renderer-app @kind constants */
import type { NotificationOption } from './notifications.type';

const NOTIFICATION_OPTIONS: readonly NotificationOption[] = [
  { key: 'notifyCheckFound', label: 'Checks Found', online: false },
  { key: 'apNotifyItemReceived', label: 'Items Received', online: true },
  { key: 'apNotifyItemSent', label: 'Items Sent', online: true },
  { key: 'apNotifyOwnCheck', label: 'Your Own Items', online: true },
  { key: 'apNotifyOtherCheck', label: "Other Players' Items", online: true },
  { key: 'apNotifyHintOwn', label: 'Your Hints', online: true },
  { key: 'apNotifyHintOther', label: 'Other Hints', online: true },
  { key: 'apNotifyConnection', label: 'Connection', online: true },
  { key: 'apNotifyJoin', label: 'Players Joining', online: true },
  { key: 'apNotifyGoal', label: 'Goals', online: true },
  { key: 'apNotifyRelease', label: 'Release and Collect', online: true },
  { key: 'apNotifyDeathLink', label: 'Deaths', online: true },
  { key: 'apNotifyChat', label: 'Chat', online: true },
];

export { NOTIFICATION_OPTIONS };
