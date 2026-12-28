/* @layer bridge-wasm @kind logic */
import type { CheckRecord } from '@rotp/game-data';
import { isPossessionByte } from '@rotp/randomizer';

const isPossessionProven = ({ gameId, fallback }: CheckRecord): boolean =>
  fallback !== undefined || isPossessionByte(gameId.bufferIndex);

export { isPossessionProven };
