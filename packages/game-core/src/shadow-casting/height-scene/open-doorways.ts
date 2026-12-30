/* @layer bridge-wasm @kind logic */
import type { CellBox } from '../../shadow-casting-types';
import { isCliffAttribute } from '../area-tiles';
import type { AreaPixels } from '../area-tiles';
import { bridgeCells } from './bridge-cells';
import type { LevelCell } from './height-scene.type';

const openDoorways = (tiles: LevelCell[], { attributes, cols }: AreaPixels, doorways: readonly CellBox[] = []): LevelCell[] => {
  for (const cell of bridgeCells(doorways, cols)) tiles[cell] = isCliffAttribute(attributes[cell] ?? 0) ? 'cliff' : 0;
  return tiles;
};

export { openDoorways };
