/* @layer bridge-wasm @kind logic */
import { DEEP_WATER_ATTRIBUTE, TILE_PX } from '../area-tiles';
import type { AreaPixels } from '../area-tiles';
import { FULL_MARK } from './height-scene.constants';
import type { SceneDraft } from './height-scene.type';

const markWater = ({ water }: SceneDraft, { attributes, cols, width }: AreaPixels): void => {
  for (const [cell, attribute] of attributes.entries()) {
    if (attribute !== DEEP_WATER_ATTRIBUTE) continue;
    const start = Math.floor(cell / cols) * TILE_PX * width + (cell % cols) * TILE_PX;
    for (let row = 0; row < TILE_PX; row += 1) water.fill(FULL_MARK, start + row * width, start + row * width + TILE_PX);
  }
};

export { markWater };
