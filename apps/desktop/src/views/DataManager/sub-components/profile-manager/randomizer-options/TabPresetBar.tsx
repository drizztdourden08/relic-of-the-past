/* @layer renderer-components @kind component */
import { useMemo } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { buildOptionsSnapshot } from '@rotp/randomizer';
import { choicesOfSnapshot } from '@app/hooks/randomizer/choices-of-snapshot';
import { PresetBar } from '@app/views/OptionPresets';
import { PRESET_TABS } from './TabPresetBar.constants';
import type { TabBlocksProps } from './OptionTabBody.type';

/** Presets for the shops, the ponds and the capacity upgrades, which are older than the setting block. */
const TabPresetBar = ({ tab, context }: TabBlocksProps) => {
  const t = useT();
  const { values, seed, edit } = context;
  const ready = useMemo(() => [{
    id: 'original',
    label: t('randomizer-world:block.preset.original'),
    help: t('data-manager:option-tabs.preset-start'),
    values: {},
  }], [t]);
  if (!PRESET_TABS.has(tab)) return null;
  return (
    <PresetBar
      key={tab}
      scope={tab}
      ready={ready}
      values={values}
      onApply={edit((next: typeof values) => choicesOfSnapshot(buildOptionsSnapshot(next), seed))}
    />
  );
};

export { TabPresetBar };
