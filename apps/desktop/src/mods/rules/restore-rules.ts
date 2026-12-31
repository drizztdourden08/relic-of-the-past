/* @layer renderer-app @kind logic */
import type { StateStampMods } from '@rotp/game-core';
import { rulesNow } from './rules-now';

const restoreRules = (kept: StateStampMods | undefined): void => { rulesNow.running?.dispatcher.restore(kept ?? null); };

export { restoreRules };
