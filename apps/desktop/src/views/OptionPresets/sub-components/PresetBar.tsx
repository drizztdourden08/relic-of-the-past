/* @layer renderer-components @kind component */
import ellipsisIcon from '@iconify-icons/lucide/ellipsis';
import { useT } from '@drizztdourden08/brock-react';
import { Inline, Select, Text } from '@drizztdourden08/tessera/primitives';
import { DropdownMenu, ValueTag } from '@drizztdourden08/tessera/composites';
import { presetChoicesOf } from '../behavior/preset-choices-of';
import { presetMenuGroups } from '../behavior/preset-menu-groups';
import { usePresetShelf } from '../behavior/usePresetShelf';
import { PresetDialogs } from './PresetDialogs';
import type { PresetBarProps } from '../OptionPresets.type';
import './PresetBar.css';

const PresetBar = ({ scope, ready, values, onApply }: PresetBarProps) => {
  const t = useT();
  const shelf = usePresetShelf({ scope, values, onApply });
  const { apply } = shelf;
  const label = t('views-randomizer:presets.preset');
  const { options, picked, pickedOwn, valuesOf } = presetChoicesOf(shelf, ready, t('views-randomizer:presets.own-setting'));

  if (apply === undefined) return <ValueTag label={label} value={picked.label} />;

  const handlePick = (value: string) => {
    const held = valuesOf.get(value);
    if (held !== undefined) apply(held);
  };

  return (
    <Inline gap="sm" align="center">
      <Text variant="caption" className="preset-bar__label">{label}</Text>
      <Select size="sm" aria-label={label} value={picked.value} options={options} onChange={handlePick} />
      <DropdownMenu
        size="sm"
        variant="ghost"
        trigger={{ label: t('views-randomizer:presets.more'), icon: ellipsisIcon, iconOnly: true }}
        groups={presetMenuGroups(shelf, pickedOwn, t)}
      />
      <PresetDialogs shelf={shelf} scope={scope} />
    </Inline>
  );
};

export { PresetBar };
