/* @layer renderer-components @kind component */
import ellipsisIcon from '@iconify-icons/lucide/ellipsis';
import { useT } from '@drizztdourden08/brock-react';
import { Inline, Select, Text } from '@drizztdourden08/tessera/primitives';
import { DropdownMenu, ValueTag } from '@drizztdourden08/tessera/composites';
import { NO_PRESET, READY_PREFIX } from '../OptionPresets.constants';
import { presetMenuGroups } from '../behavior/preset-menu-groups';
import { usePresetShelf } from '../behavior/usePresetShelf';
import { PresetDialogs } from './PresetDialogs';
import type { PresetBarProps } from '../OptionPresets.type';

/** One line over a part of the form: which preset it equals, the others to pick, and the player's own. */
const PresetBar = ({ scope, ready, values, onApply }: PresetBarProps) => {
  const t = useT();
  const shelf = usePresetShelf({ scope, values, onApply });
  const { own, apply, isInUse } = shelf;
  const readyUsed = ready.find((preset) => isInUse(preset.values));
  const ownUsed = own.find((preset) => isInUse(preset.values));
  const label = t('views-randomizer:presets.preset');
  const ownSetting = t('views-randomizer:presets.own-setting');

  if (apply === undefined) return <ValueTag label={label} value={readyUsed?.label ?? ownUsed?.name ?? ownSetting} />;

  const options = [
    ...(readyUsed === undefined && ownUsed === undefined ? [{ value: NO_PRESET, label: ownSetting }] : []),
    ...ready.map((preset) => ({ value: `${READY_PREFIX}${preset.id}`, label: preset.label, description: preset.help })),
    ...own.map((preset) => ({ value: preset.id, label: preset.name })),
  ];
  const picked = readyUsed === undefined ? ownUsed?.id ?? NO_PRESET : `${READY_PREFIX}${readyUsed.id}`;
  const handlePick = (value: string) => {
    const held = own.find(({ id }) => id === value) ?? ready.find(({ id }) => `${READY_PREFIX}${id}` === value);
    if (held !== undefined) apply(held.values);
  };

  return (
    <Inline gap="sm" align="center">
      <Text variant="caption">{label}</Text>
      <Select size="sm" aria-label={label} value={picked} options={options} onChange={handlePick} />
      <DropdownMenu
        size="sm"
        variant="ghost"
        trigger={{ label: t('views-randomizer:presets.more'), icon: ellipsisIcon, iconOnly: true }}
        groups={presetMenuGroups(shelf, ownUsed, t)}
      />
      <PresetDialogs shelf={shelf} scope={scope} />
    </Inline>
  );
};

export { PresetBar };
