/* @layer renderer-components @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Message } from '@drizztdourden08/brock-core/i18n';
import type { DialogueTrigger } from '@rotp/game-data';

const SHOWN_BY: Record<DialogueTrigger, Message | null> = {
  'talk': msg('language-names:shown.talk'),
  'sign': msg('language-names:shown.sign'),
  'telepathy': msg('language-names:shown.telepathy'),
  'item-get': msg('language-names:shown.item-get'),
  'menu': msg('language-names:shown.menu'),
  'cutscene': msg('language-names:shown.cutscene'),
  'system': msg('language-names:shown.system'),
  'choice-cursor': msg('language-names:shown.choice-cursor'),
  'unknown': null,
};

export { SHOWN_BY };
