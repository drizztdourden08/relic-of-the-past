/* @layer bridge-wasm @kind logic */
import { areaTilesNow, landsAround, placeSources } from '../../fluid/place-tiles';
import { TILE_PX } from '../../shadow-casting/area-tiles';
import type { CoreLightFrame } from '../../shadow-casting/core-frame';
import { rectShared, SEEN_BESIDE, windowOver } from '../../shadow-casting/joined-land';
import type { Rect } from '../../shadow-casting/joined-land';
import { BESIDE_WINDOW, LOOK_EVERY } from './rain-ground.constants';
import { rainGroundOf } from './rain-ground-of';
import type { JoinedRainGround, RainGround } from './rain-ground.type';

const joinedCells = ({ left, top, right, bottom }: Rect, grounds: readonly RainGround[]): RainGround => {
  const cols = (right - left) / TILE_PX, rows = (bottom - top) / TILE_PX, cells = new Uint8Array(cols * rows);
  for (const { cells: own, cols: across, rows: down, home: [x, y] } of grounds) {
    const cut = rectShared({ left, top, right, bottom }, { left: x, top: y, right: x + across * TILE_PX, bottom: y + down * TILE_PX });
    if (!cut) continue;
    const from = (cut.left - x) / TILE_PX, wide = (cut.right - cut.left) / TILE_PX;
    for (let row = cut.top; row < cut.bottom; row += TILE_PX) cells.set(own.subarray((row - y) / TILE_PX * across + from, (row - y) / TILE_PX * across + from + wide), (row - top) / TILE_PX * cols + (cut.left - left) / TILE_PX);
  }
  return { cells, cols, rows, home: [left, top] };
};

const isSameGround = (known: RainGround | undefined, fresh: RainGround): boolean => known?.cells.length === fresh.cells.length && known.cells.every((cell, at) => cell === fresh.cells[at]);

const createJoinedRainGround = (): JoinedRainGround => {
  const known = new Map<number, RainGround>(), now: { window: Rect | null; ground: RainGround | null; isChanged: boolean; turn: number } = { window: null, ground: null, isChanged: false, turn: 0 };

  const look = (core: CoreLightFrame, all: readonly number[]): void => {
    now.turn += 1;
    const missing = all.find((one) => !known.has(one)), area = missing ?? all[Math.floor(now.turn / LOOK_EVERY) % all.length] ?? core.area;
    const tiles = missing !== undefined || now.turn % LOOK_EVERY === 0 ? areaTilesNow(core, area, known.has(area)) : null, fresh = tiles && rainGroundOf(tiles, area);
    if (!fresh || isSameGround(known.get(area), fresh)) return;
    known.set(area, fresh);
    now.isChanged = true;
  };

  return {
    rest: () => {
      known.clear();
      Object.assign(now, { window: null, ground: null });
    },
    follow: (core: CoreLightFrame) => {
      const view = placeSources.view(), all = [core.area, ...landsAround(SEEN_BESIDE.rainGround + BESIDE_WINDOW)];
      look(core, all);
      const window = view ? windowOver(view, 'rainGround', now.window) : now.window;
      if (window && (now.isChanged || window !== now.window || !now.ground)) now.ground = joinedCells(window, all.flatMap((one) => known.get(one) ?? []));
      Object.assign(now, { window, isChanged: false });
      return now.ground;
    },
  };
};

export { createJoinedRainGround };
