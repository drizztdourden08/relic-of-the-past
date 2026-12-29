/* @layer renderer-components @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { MenuGroup } from '@drizztdourden08/tessera/composites';
import type { OwnPreset } from '@app/option-presets';
import type { PresetShelf } from '../OptionPresets.type';

/** The menu beside the preset list of a block. The second group works on the player's own preset that is in use. */
const presetMenuGroups = (shelf: PresetShelf, picked: OwnPreset | undefined, t: I18n['t']): readonly MenuGroup[] => {
  const { loaded, ask, duplicate, copyText, saveFile, remove } = shelf;
  const shared = {
    id: 'shelf',
    items: [
      { id: 'save', label: t('views-randomizer:presets.save'), disabled: !loaded, onSelect: () => ask({ kind: 'save' }) },
      { id: 'add', label: t('views-randomizer:presets.add'), disabled: !loaded, onSelect: () => ask({ kind: 'add' }) },
    ],
  };
  if (picked === undefined) return [shared];
  return [shared, {
    id: 'picked',
    label: picked.name,
    items: [
      { id: 'rename', label: t('views-randomizer:presets.rename'), onSelect: () => ask({ kind: 'rename', preset: picked }) },
      { id: 'duplicate', label: t('views-randomizer:presets.duplicate'), onSelect: () => duplicate(picked) },
      { id: 'copy-text', label: t('views-randomizer:presets.copy-text'), onSelect: () => copyText(picked) },
      { id: 'save-file', label: t('views-randomizer:presets.save-file'), onSelect: () => saveFile(picked) },
      { id: 'delete', label: t('views-randomizer:presets.delete'), kind: 'confirm', tone: 'danger', onSelect: () => remove(picked) },
    ],
  }];
};

export { presetMenuGroups };
