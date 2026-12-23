/* @layer renderer-app @kind types */
import type { Message } from '@drizztdourden08/brock-core/i18n';
import type { OnlineNoticeSettingKey } from '@rotp/features';

type NotificationKey = 'notifyCheckFound' | OnlineNoticeSettingKey;

interface NotificationOption {
  key: NotificationKey;
  label: Message;
  online: boolean;
}

export type { NotificationKey, NotificationOption };
