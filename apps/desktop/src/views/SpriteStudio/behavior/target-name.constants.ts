/* @layer renderer-components @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Message } from '@drizztdourden08/brock-core/i18n';

const ITEM_TARGET_NAMES: Readonly<Record<string, Message>> = {
  'target-item-bow-and-arrows': msg('views-sprite-studio:target.bowAndArrows'),
};

export { ITEM_TARGET_NAMES };
