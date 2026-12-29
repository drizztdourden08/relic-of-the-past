/* @layer renderer-lib @kind logic */
import { getAppState, updateAppState } from '@drizztdourden08/brock-react';
import type { OptionPresetsAppState, OwnPreset } from './option-presets.type';

/** The player's presets live in the state of the app: every profile sees them, and no seed holds them. */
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
