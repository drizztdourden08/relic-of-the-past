/* @layer renderer-components @kind logic */
import { SETTING_BLOCKS, optionByKey, settingKeysOf } from '@rotp/randomizer';
import type { SettingBlock } from '@rotp/randomizer';
import { tabOfOption } from '@app/hooks/randomizer/option-tab-model/tab-of-option';
import type { OptionTabId } from '@app/hooks/randomizer/option-tab-model';

/** The blocks of a tab, by the group their rows belong to. */
const settingBlocksOfTab = (tab: OptionTabId): readonly SettingBlock[] => SETTING_BLOCKS.filter((block) => {
  const row = optionByKey.get(settingKeysOf(block)[0] ?? '');
  return row !== undefined && tabOfOption(row) === tab;
});

export { settingBlocksOfTab };
