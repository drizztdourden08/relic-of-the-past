/* @layer renderer-app @kind logic */
import { statusGet } from '@rotp/game-core';
import type { DevCore } from '@rotp/game-core';

const statusValue = (core: DevCore, name: string): number | null => {
  const outcome = statusGet(core, name);
  return outcome.ok ? outcome.values[0]?.value ?? null : null;
};

export { statusValue };
