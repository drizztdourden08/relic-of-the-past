/* @layer renderer-components @kind constants */
import type { MessageKey } from '@drizztdourden08/brock-core/i18n';

const TARGET_NAMES: Readonly<Record<string, MessageKey>> = {
  'target-agahnim': 'views-sprite-studio:target.agahnim',
  'target-blacksmiths': 'views-sprite-studio:target.blacksmiths',
  'target-fortune-teller': 'views-sprite-studio:target.fortuneTeller',
  'target-item-bow-and-arrows': 'views-sprite-studio:target.bowAndArrows',
  'target-priest': 'views-sprite-studio:target.priest',
  'target-sahasrahla': 'views-sprite-studio:target.sahasrahla',
  'target-sick-kid': 'views-sprite-studio:target.sickKid',
  'target-uncle': 'views-sprite-studio:target.uncle',
  'target-witch': 'views-sprite-studio:target.witch',
};

export { TARGET_NAMES };
