/* @layer renderer-other @kind logic */
import type { StateStampMods } from '@rotp/game-core';
import { rulesNow } from './rules-now';
import { startRules } from './start-rules';

const restoreRules = (kept: StateStampMods | null): void => {
  const { running } = rulesNow;
  if (running !== null) void startRules([...running.wanted], () => kept);
};

export { restoreRules };
