/* @layer bridge-wasm @kind logic */
import { isCliffAttribute, TILE_PX } from '../area-tiles';
import type { AreaPixels } from '../area-tiles';
import { ROCK } from './height-scene.constants';
import type { SceneDraft } from './height-scene.type';

const releaseRock = ({ footing, rise, normalX, normalY, leaves }: SceneDraft, { entries, attributes, cols, width }: AreaPixels): void => {
  const tileAt = (cell: number): number => Math.floor(cell / width / TILE_PX) * cols + Math.floor((cell % width) / TILE_PX);
  for (const [cell, leaf] of leaves.entries()) {
    if (leaf === 0 || !ROCK.has(entries[cell] ?? 0) || !isCliffAttribute(attributes[tileAt(cell)] ?? 0)) continue;
    for (const values of [footing, rise, normalX, normalY, leaves]) values[cell] = 0;
  }
};

export { releaseRock };
