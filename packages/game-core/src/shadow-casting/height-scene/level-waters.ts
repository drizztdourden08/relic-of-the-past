/* @layer bridge-wasm @kind logic */
import { isWaterAttribute } from '../area-tiles';
import type { AreaPixels } from '../area-tiles';
import type { LevelCell } from './height-scene.type';

const bodyFrom = (first: number, isWet: Uint8Array, cols: number): number[] => {
  const body = [first];
  isWet[first] = 0;
  for (const cell of body) {
    const col = cell % cols;
    for (const next of [col > 0 ? cell - 1 : -1, col < cols - 1 ? cell + 1 : -1, cell - cols, cell + cols]) {
      if (isWet[next] !== 1) continue;
      isWet[next] = 0;
      body.push(next);
    }
  }
  return body;
};

const levelWaters = (tiles: LevelCell[], { attributes, cols }: AreaPixels): LevelCell[] => {
  const isWet = Uint8Array.from(attributes, (attribute, cell) => (isWaterAttribute(attribute) && typeof tiles[cell] === 'number' ? 1 : 0));
  const out = [...tiles];
  for (const first of isWet.keys()) {
    if (isWet[first] !== 1) continue;
    const body = bodyFrom(first, isWet, cols), level = body.reduce((most, cell) => Math.max(most, Number(tiles[cell])), -Infinity);
    for (const cell of body) out[cell] = level;
  }
  return out;
};

export { levelWaters };
