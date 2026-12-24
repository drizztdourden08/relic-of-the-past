/* @layer bridge-wasm @kind logic */
import { fieldById, readField } from '@rotp/game-core';
import type { CapacityLimit } from './linked-rule.type';

const capacityOf = (block: Uint8Array, { upgradesFieldId, ladder }: CapacityLimit): number => {
  const upgrades = fieldById(upgradesFieldId);
  const level = upgrades === null ? 0 : readField(block, upgrades);
  return ladder[Math.min(level, ladder.length - 1)] ?? 0;
};

export { capacityOf };
