/* @layer renderer-app @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { NotificationOption } from './notifications.type';

const NOTIFICATION_OPTIONS: readonly NotificationOption[] = [
  { key: 'notifyCheckFound', label: msg('settings-notifications:option.check-found'), online: false },
  { key: 'apNotifyItemReceived', label: msg('settings-online:ap-notify-item-received.label'), online: true },
  { key: 'apNotifyItemSent', label: msg('settings-online:ap-notify-item-sent.label'), online: true },
  { key: 'apNotifyOwnCheck', label: msg('settings-online:ap-notify-own-check.label'), online: true },
  { key: 'apNotifyOtherCheck', label: msg('settings-online:ap-notify-other-check.label'), online: true },
  { key: 'apNotifyHintOwn', label: msg('settings-online:ap-notify-hint-own.label'), online: true },
  { key: 'apNotifyHintOther', label: msg('settings-online:ap-notify-hint-other.label'), online: true },
  { key: 'apNotifyConnection', label: msg('settings-online:ap-notify-connection.label'), online: true },
  { key: 'apNotifyJoin', label: msg('settings-online:ap-notify-join.label'), online: true },
  { key: 'apNotifyGoal', label: msg('settings-online:ap-notify-goal.label'), online: true },
  { key: 'apNotifyRelease', label: msg('settings-online:ap-notify-release.label'), online: true },
  { key: 'apNotifyDeathLink', label: msg('settings-online:ap-notify-death-link.label'), online: true },
  { key: 'apNotifyChat', label: msg('settings-online:ap-notify-chat.label'), online: true },
  { key: 'notifyPackReview', label: msg('settings-notifications:option.pack-review'), online: false, reviewer: true },
];

export { NOTIFICATION_OPTIONS };
