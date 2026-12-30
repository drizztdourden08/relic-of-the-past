/* @layer bridge-wasm @kind logic */
import type { JapaneseLayoutBanks } from '../types';
import { lifecycleState } from './lifecycle-state';

const setJapaneseLayout = (banks: JapaneseLayoutBanks): void => {
  lifecycleState.pendingJapaneseLayout = banks;
};

export { setJapaneseLayout };
