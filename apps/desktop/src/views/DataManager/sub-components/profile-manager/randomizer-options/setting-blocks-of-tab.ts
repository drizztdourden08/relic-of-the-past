/* @layer renderer-components @kind logic */
import { SETTING_BLOCKS, optionByKey, settingKeysOf } from '@rotp/randomizer';
import type { OptionValue, SettingBlock } from '@rotp/randomizer';
import { tabOfOption } from '@app/hooks/randomizer/option-tab-model/tab-of-option';
import type { OptionTabId } from '@app/hooks/randomizer/option-tab-model';

const settingBlocksOfTab = (
  tab: OptionTabId, values: Readonly<Record<string, OptionValue>>,
): readonly SettingBlock[] => SETTING_BLOCKS.filter((block) => {
  const row = optionByKey.get(settingKeysOf(block)[0] ?? '');
  return row !== undefined && tabOfOption(row) === tab && block.used?.(values) !== false;
});

export { settingBlocksOfTab };
