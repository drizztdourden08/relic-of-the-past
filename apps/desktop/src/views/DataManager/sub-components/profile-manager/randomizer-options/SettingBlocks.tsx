/* @layer renderer-components @kind component */
import { useMemo } from 'react';
import { useText } from '@drizztdourden08/brock-react';
import { PRIZE_BLOCK, settingOfValues, valuesOfSetting } from '@rotp/randomizer';
import type { BlockSetting } from '@rotp/randomizer';
import { SettingBlock } from '@app/compounds/SettingBlock';
import { settingBlockValuesOf } from '@app/hooks/randomizer/setting-block-choices';
import { PresetBar } from '@app/views/OptionPresets';
import { prizeRefusalOf } from './prize-refusal-of';
import { readyPresetsOfBlock } from './ready-presets-of-block';
import { settingBlocksOfTab } from './setting-blocks-of-tab';
import type { TabBlocksProps } from './OptionTabBody.type';

const SettingBlocks = ({ tab, context }: TabBlocksProps) => {
  const text = useText();
  const { choices, values, seed, edit } = context;
  const refusal = useMemo(() => (tab === 'dungeon' ? prizeRefusalOf(values, seed) : null), [tab, values, seed]);
  return settingBlocksOfTab(tab, values).map((block) => (
    <SettingBlock
      key={block.key}
      block={block}
      setting={settingOfValues(block, choices.settingBlocks)}
      refusal={block.key === PRIZE_BLOCK.key ? refusal : null}
      presets={(
        <PresetBar
          scope={block.key}
          ready={readyPresetsOfBlock(block, text)}
          values={values}
          onApply={edit((next: typeof values) => ({ ...choices, settingBlocks: settingBlockValuesOf(next) }))}
        />
      )}
      onChange={edit((next: BlockSetting) => ({
        ...choices, settingBlocks: { ...choices.settingBlocks, ...valuesOfSetting(block, next) },
      }))}
    />
  ));
};

export { SettingBlocks };
