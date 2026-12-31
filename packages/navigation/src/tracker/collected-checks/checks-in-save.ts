/* @layer bridge-wasm @kind logic */
import type { CheckId } from '@rotp/game-data';
import { collectedChecksState } from './collected-checks-state';

const checksInSave = (): ReadonlySet<CheckId> => collectedChecksState.inSave;

export { checksInSave };
