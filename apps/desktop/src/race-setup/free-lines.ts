/* @layer renderer-lib @kind logic */
import type { GameSettings } from '@rotp/features';
import { serializeToIni } from '@rotp/game-core';
import { configLines } from '@rotp/run-proof';

const freeLines = (settings: GameSettings, variants: readonly GameSettings[]): string[] => {
  const now = configLines(serializeToIni(settings));
  const free = variants.flatMap((variant) => [...configLines(serializeToIni(variant))].filter(([name, value]) => now.get(name) !== value).map(([name]) => name));
  return [...new Set(free)];
};

export { freeLines };
