/* @layer renderer-app @kind types */
import type { OnlineNoticeSettingKey } from '@rotp/features';

type NotificationKey = 'notifyCheckFound' | OnlineNoticeSettingKey;

interface NotificationOption {
  key: NotificationKey;
  label: string;
  online: boolean;
}

export type { NotificationKey, NotificationOption };
