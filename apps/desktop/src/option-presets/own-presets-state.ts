/* @layer renderer-lib @kind logic */
import { getAppState, updateAppState } from '@drizztdourden08/brock-react';
import type { OptionPresetsAppState, OwnPreset } from './option-presets.type';

const ownPresetsState = {
  read: async (): Promise<readonly OwnPreset[]> => {
    const state: OptionPresetsAppState = await getAppState();
    return state.optionPresets ?? [];
  },
  write: async (optionPresets: readonly OwnPreset[]): Promise<void> => {
    await updateAppState((state): OptionPresetsAppState => ({ ...state, optionPresets }));
  },
};

export { ownPresetsState };
