/* @layer bridge-wasm @kind logic */
import { devMemory } from '../dev-memory';
import type { DevCore, TeleportReport } from '../dev-tools.type';
import { PLACED_SPRITES } from './live-sprites.constants';
import type { PlacedSprite } from './live-sprites.type';

const readPlacedSprites = (core: DevCore, { indoors, areaOrigin }: TeleportReport): PlacedSprite[] => {
  if (indoors) return [];
  const cells = devMemory.readRange(core, 'ram', PLACED_SPRITES.table, PLACED_SPRITES.length);
  const flags = devMemory.readRange(core, 'ram', PLACED_SPRITES.started, PLACED_SPRITES.startedLength);
  return Array.from(cells).flatMap((value, cell) => {
    if (value === 0 || value >= PLACED_SPRITES.overlordMin) return [];
    const world = {
      x: areaOrigin.x + ((cell >> 8) & 3) * 0x100 + ((cell & 0x0f) << 4),
      y: areaOrigin.y + (cell >> 10) * 0x100 + (cell & 0xf0),
    };
    const started = ((flags[cell >> 3] ?? 0) & (0x80 >> (cell & 7))) !== 0;
    return [{ type: value - 1, world, started }];
  });
};

export { readPlacedSprites };
