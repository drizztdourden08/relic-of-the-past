/* @layer renderer-lib @kind logic */
import { SETTING_BLOCKS, optionCatalog, settingKeysOf } from '@rotp/randomizer';
import type { OptionDef } from '@rotp/randomizer';
import { tabOfOption } from '@app/hooks/randomizer/option-tab-model/tab-of-option';
import { FORM_SCOPE } from './option-presets.constants';
import type { PresetScope } from './option-presets.type';

/** The switches of an online session, such as Death Link, are the player's own and never part of a preset. */
const isShareable = ({ group, locked }: OptionDef): boolean => group !== 'session' && !locked;

const presetScopeKeys = (scope: PresetScope): ReadonlySet<string> => {
  const block = SETTING_BLOCKS.find(({ key }) => key === scope);
  if (block !== undefined) return new Set(settingKeysOf(block));
  const options = optionCatalog.filter(isShareable);
  return new Set((scope === FORM_SCOPE ? options : options.filter((option) => tabOfOption(option) === scope)).map(({ key }) => key));
};

export { presetScopeKeys };
