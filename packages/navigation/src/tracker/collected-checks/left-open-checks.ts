/* @layer bridge-wasm @kind logic */
import type { CheckId } from '@rotp/game-data';
import { collectedChecksState } from './collected-checks-state';

const leftOpenChecks = (): readonly CheckId[] => {
  const { collected, inSave } = collectedChecksState;
  return [...collected].filter((id) => !inSave.has(id));
};

export { leftOpenChecks };
