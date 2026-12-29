/* @layer renderer-lib @kind logic */
import { getPlatform } from '@drizztdourden08/brock-react';
import { PRESET_FILE_EXTENSION } from './option-presets.constants';
import { textOfPreset } from './text-of-preset';
import type { PresetDraft } from './option-presets.type';

const fileNameOf = (name: string): string => `${name.replaceAll(/[\\/:*?"<>|]/g, '').trim() || 'preset'}.${PRESET_FILE_EXTENSION}`;

const presetFiles = {
  save: async (preset: PresetDraft): Promise<boolean> => {
    const bytes = new TextEncoder().encode(textOfPreset(preset));
    const { saved } = await getPlatform().filePicker.saveFile({ name: fileNameOf(preset.name), bytes, extensions: [PRESET_FILE_EXTENSION] });
    return saved;
  },
  pick: async (): Promise<string | null> => {
    const picked = await getPlatform().filePicker.pickFile({ extensions: [PRESET_FILE_EXTENSION], anyType: 'mobile' });
    return picked === null ? null : new TextDecoder().decode(picked.bytes);
  },
};

export { presetFiles };
