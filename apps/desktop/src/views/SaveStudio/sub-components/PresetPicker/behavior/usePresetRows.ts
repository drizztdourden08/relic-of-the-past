/* @layer renderer-components @kind hook */
import { useMemo } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { listPresets } from '@rotp/navigation';
import { GROUP_KEYS, PRESET_GROUPS } from '../PresetPicker.constants';
import { presetName } from './preset-name';
import type { PresetRow } from '../PresetPicker.type';

/** Every preset as a named row, and the group headings in the order the list shows them. */
const usePresetRows = () => {
  const t = useT();

  return useMemo(() => {
    const rows: PresetRow[] = listPresets().map((preset) => ({
      id: preset.id, name: presetName(preset), groupName: t(GROUP_KEYS[preset.group]), preset,
    }));
    return { rows, groups: PRESET_GROUPS.map((group) => ({ name: t(GROUP_KEYS[group]) })) };
  }, [t]);
};

export { usePresetRows };
