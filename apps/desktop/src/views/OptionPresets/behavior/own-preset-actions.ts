/* @layer renderer-components @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { ActionItem } from '@drizztdourden08/tessera/composites';
import type { OwnPreset } from '@app/option-presets';
import type { PresetShelf } from '../OptionPresets.type';

const ownPresetActions = (preset: OwnPreset, shelf: PresetShelf, t: I18n['t']): readonly ActionItem[] => {
  const { apply, ask, copiedId, copyText, duplicate, remove, saveFile } = shelf;
  return [
    ...(apply === undefined ? [] : [{ id: 'use', label: t('views-randomizer:presets.use'), kind: 'primary' as const, onSelect: () => apply(preset.values) }]),
    { id: 'rename', label: t('views-randomizer:presets.rename'), onSelect: () => ask({ kind: 'rename', preset }) },
    { id: 'duplicate', label: t('views-randomizer:presets.duplicate'), onSelect: () => duplicate(preset) },
    {
      id: 'copy-text',
      label: copiedId === preset.id ? t('views-randomizer:presets.copied') : t('views-randomizer:presets.copy-text'),
      onSelect: () => copyText(preset),
    },
    { id: 'save-file', label: t('views-randomizer:presets.save-file'), onSelect: () => saveFile(preset) },
    { id: 'delete', label: t('views-randomizer:presets.delete'), kind: 'danger', confirm: true, onSelect: () => remove(preset) },
  ];
};

export { ownPresetActions };
