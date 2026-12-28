/* @layer bridge-wasm @kind logic */
import type { CheckId } from '@rotp/game-data';
import { collectedChecksState } from './collected-checks-state';

const takeRetakenChecks = (): readonly CheckId[] => {
  const { collected, inSave, settled } = collectedChecksState;
  collectedChecksState.settled = inSave;
  if (settled === null) return [];
  return [...inSave].filter((id) => !settled.has(id) && collected.has(id));
};

export { takeRetakenChecks };
