/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../area-tiles';
import { GROUND_PART, PLATE_PART, PLATE_SHADE, POT_PART, POT_PX, POT_SHADE } from './pots.constants';
import type { Pot } from './pots.type';
import { OWN_MARK, ROOM_SIDE, ROOM_TILES, SHADE_MARKS, SIDE_WAY } from './room-scene.constants';

const markPots = (feet: Uint8Array, pots: readonly Pot[]): void => {
  for (const { cell, parts } of pots) {
    const left = (cell % ROOM_TILES) * TILE_PX, top = Math.floor(cell / ROOM_TILES) * TILE_PX;
    const partAt = (x: number, y: number): number => (x < 0 || y < 0 || x >= POT_PX || y >= POT_PX ? GROUND_PART : parts[Math.floor(y) * POT_PX + Math.floor(x)] ?? GROUND_PART);
    const shadeBy = (part: number, { reach, share }: { reach: number; share: number }, x: number, y: number): number => {
      let away = 1;
      while (away <= reach && partAt(x + 0.5 - SIDE_WAY.across * away, y + 0.5 - SIDE_WAY.down * away) < part) away += 1;
      return away > reach ? 0 : share * (1 - (away - 1) / reach);
    };
    const markAt = (x: number, y: number): void => {
      const part = partAt(x, y), at = (top + y) * ROOM_SIDE + left + x, before = (feet[at] ?? 0) % OWN_MARK;
      if (part === POT_PART) {
        feet[at] = OWN_MARK + Math.round(POT_SHADE.share * SHADE_MARKS);
        return;
      }
      const byPot = shadeBy(POT_PART, POT_SHADE, x, y), byPlate = part === GROUND_PART ? shadeBy(PLATE_PART, PLATE_SHADE, x, y) : 0;
      feet[at] = Math.max(before, Math.round(Math.max(byPot, byPlate) * SHADE_MARKS));
    };
    for (let y = 0; y < POT_PX + PLATE_SHADE.reach; y += 1) for (let x = 0; x < POT_PX + PLATE_SHADE.reach; x += 1) markAt(x, y);
  }
};

export { markPots };
