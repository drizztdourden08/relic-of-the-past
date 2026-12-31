/* @layer renderer-app @kind types */
import type { Message } from '@drizztdourden08/brock-core/i18n';
import type { OnlineNoticeSettingKey } from '@rotp/features';

type NotificationKey = 'notifyCheckFound' | 'notifyPackReview' | OnlineNoticeSettingKey;

interface NotificationOption {
  key: NotificationKey;
  label: Message;
  online: boolean;
  reviewer?: boolean;
}

export type { NotificationKey, NotificationOption };
