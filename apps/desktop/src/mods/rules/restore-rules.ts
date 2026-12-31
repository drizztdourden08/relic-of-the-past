/* @layer renderer-app @kind logic */
import type { StateStampMods } from '@rotp/game-core';
import { rulesNow } from './rules-now';

const restoreRules = (kept: StateStampMods | null): void => { rulesNow.running?.dispatcher.restore(kept); };

export { restoreRules };
