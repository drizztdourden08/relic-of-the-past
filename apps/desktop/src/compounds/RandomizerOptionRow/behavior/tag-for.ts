/* @layer renderer-components @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Message } from '@drizztdourden08/brock-core/i18n';
import type { OptionDef } from '@rotp/randomizer';

const tagFor = (option: OptionDef): Message | null => {
  if (!option.locked) return null;
  if (option.implementation === 'not-implemented') return msg('compounds:option-tag.not-in-version');
  if (option.implementation === 'not-applicable') return msg('compounds:option-tag.not-used');
  return msg('compounds:option-tag.fixed');
};

export { tagFor };
