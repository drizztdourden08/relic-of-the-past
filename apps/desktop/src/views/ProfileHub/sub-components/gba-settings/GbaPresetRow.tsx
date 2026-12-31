/* @layer renderer-components @kind component */
import { useMemo } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { SettingsRow } from '@drizztdourden08/tessera/composites';
import { ToggleGroup } from '@drizztdourden08/tessera/primitives';
import { gbaPresetOf, gbaPresetPatch } from '@rotp/features';
import type { GbaPreset } from '@rotp/features';
import type { GbaPresetRowProps } from './gba-settings.type';

const GbaPresetRow = (props: GbaPresetRowProps) => {
  const { settings, onChange, entries } = props;
  const t = useT();
  const options = useMemo((): { value: GbaPreset; label: string }[] => [
    { value: 'original', label: t('gba:preset.original') },
    { value: 'cartridge', label: t('gba:preset.cartridge') },
    { value: 'everything', label: t('gba:preset.everything') },
  ], [t]);
  const now = gbaPresetOf(settings, entries);
  const handleChange = (next: GbaPreset[]) => {
    const chosen = next.find((preset) => preset !== now);
    if (chosen !== undefined) onChange(gbaPresetPatch(settings, entries, chosen));
  };
  const control = <ToggleGroup<GbaPreset> value={now === null ? [] : [now]} options={options} onChange={handleChange} />;
  return <SettingsRow id="gba-preset" title={t('gba:preset.label')} description={t('gba:preset.description')} input={{ kind: 'custom', control }} />;
};

export { GbaPresetRow };
