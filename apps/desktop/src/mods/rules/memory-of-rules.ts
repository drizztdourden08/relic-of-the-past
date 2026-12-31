/* @layer renderer-other @kind logic */
import type { StateStampMods } from '@rotp/game-core';
import { rulesNow } from './rules-now';

const memoryOfRules = (): StateStampMods | null => {
  const { running } = rulesNow;
  if (running === null || running.order.length === 0) return null;
  return { frame: running.dispatcher.frame(), memory: running.dispatcher.notes() };
};

export { memoryOfRules };
