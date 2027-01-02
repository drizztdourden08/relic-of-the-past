/* @layer bridge-wasm @kind logic */
import { tileFacts } from './tile-facts';
import type { LandFacts, SnowDraft } from './snow-land.type';

const openDraft = (facts: LandFacts): SnowDraft => {
  const cells = facts.width * facts.height, bytes = (): Uint8Array => new Uint8Array(cells);
  return {
    ...facts, tiles: tileFacts(facts), sorts: bytes(), shares: new Float32Array(cells), isCap: bytes(), isTrimmed: bytes(), isGap: bytes(), soils: bytes(), edges: bytes(), walls: bytes(), roads: bytes(),
    own: new Float32Array(cells).fill(-1), veils: new Float32Array(cells).fill(1),
  };
};

export { openDraft };
