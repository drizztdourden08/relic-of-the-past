/* @layer renderer-app @kind component */
import { useMemo } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { SegmentedControl } from '@drizztdourden08/tessera/primitives';
import { PICTURE_PRESET_KEY, picturePresetOf, picturePresetPatch } from '@rotp/features';
import type { PicturePreset } from '@rotp/features';
import { KeyedControlRow } from '../KeyedControlRow';
import type { ControlContext } from '../settings-controls.type';

const PresetRow = (props: ControlContext) => {
  const { settings, onChange, disabled } = props;
  const t = useT();
  const options = useMemo((): { value: PicturePreset; label: string }[] => [
    { value: 'original', label: t('settings-improvements:preset.original') },
    { value: 'calm', label: t('settings-improvements:preset.calm') },
    { value: 'everything', label: t('settings-improvements:preset.everything') },
  ], [t]);
  const now = picturePresetOf(settings);
  const choices = now === null ? [...options, { value: 'custom' as const, label: t('settings-improvements:preset.custom') }] : options;
  const control = <SegmentedControl<PicturePreset | 'custom'> size="sm" aria-label={t('settings-improvements:preset.label')} value={now ?? 'custom'} options={choices}
    onChange={(next) => { if (next !== 'custom') onChange(picturePresetPatch(next, settings)); }} disabled={disabled} />;
  return <KeyedControlRow settingKey={PICTURE_PRESET_KEY} input={{ kind: 'custom', control }} disabled={disabled} />;
};

export { PresetRow };
