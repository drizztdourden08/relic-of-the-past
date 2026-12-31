/* @layer renderer-other @kind logic */
import type { StateStampMods } from '@rotp/game-core';
import { rulesNow } from './rules-now';

const memoryOfRules = (): StateStampMods | null => {
  const { running } = rulesNow;
  return running === null || running.dispatcher.wanted() === 0 ? null : running.dispatcher.memory();
};

export { memoryOfRules };
