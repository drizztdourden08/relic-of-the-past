/* @layer bridge-wasm @kind logic */
import { pushJapaneseLayout, pushLanguageScreens } from '../bridge/wasm-call';
import type { EmscriptenModule } from '../types';
import { lifecycleState } from './lifecycle-state';

const pushPendingLanguageScreens = (mod: EmscriptenModule): number[] => {
  const refused = [
    ...pushLanguageScreens(mod, lifecycleState.pendingLanguageScreens), ...pushJapaneseLayout(mod, lifecycleState.pendingJapaneseLayout),
  ];
  lifecycleState.pendingLanguageScreens = [];
  lifecycleState.pendingJapaneseLayout = { set: [], english: [] };
  return refused;
};

export { pushPendingLanguageScreens };
