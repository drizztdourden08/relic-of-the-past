/* @layer bridge-wasm @kind logic */
import { DEEP_WATER_ATTRIBUTE, SHALLOW_WATER_ATTRIBUTE } from '../area-tiles';
import type { AreaPixels } from '../area-tiles';
import type { LevelCell } from './height-scene.type';
import { SHALLOW_LEVEL } from './height-scene.constants';

const levelShallows = (tiles: LevelCell[], { attributes, cols }: AreaPixels): void => {
  const isOpen = Uint8Array.from(attributes, (attribute) => (attribute === SHALLOW_WATER_ATTRIBUTE ? 1 : 0));
  const wet = Array.from(attributes.keys()).filter((cell) => attributes[cell] === DEEP_WATER_ATTRIBUTE);
  for (const cell of wet) {
    const col = cell % cols;
    for (const next of [col > 0 ? cell - 1 : -1, col < cols - 1 ? cell + 1 : -1, cell - cols, cell + cols]) {
      if (isOpen[next] !== 1) continue;
      isOpen[next] = 0;
      tiles[next] = tiles[cell] ?? null;
      wet.push(next);
    }
  }
  for (const [cell, open] of isOpen.entries()) if (open === 1) tiles[cell] = Math.min(Number(tiles[cell]) || 0, SHALLOW_LEVEL);
};

export { levelShallows };
