/* @layer bridge-wasm @kind logic */
import { placeSources, placeTiles } from '../../fluid/place-tiles';
import type { AreaTiles } from '../../shadow-casting/area-tiles';
import type { CoreLightFrame } from '../../shadow-casting/core-frame';
import { rectShared, SEEN_BESIDE, windowOver } from '../../shadow-casting/joined-land';
import type { Rect } from '../../shadow-casting/joined-land';
import { landHeights } from '../../shadow-casting/live-scene/land-heights';
import { TILE_PX } from '../../shadow-casting/area-tiles';
import { joinedWaterGround, readWaterArea } from '../joined-water';
import type { WaterArea } from '../joined-water';
import { areaWords } from '../water-ground';
import type { WaterPlace } from '../water-ground';
import { isWaterLoading } from './is-water-loading';
import { BESIDE_WINDOW } from './live-water.constants';
import type { JoinedWater, JoinedWaterState, WaterLook } from './live-water.type';
import { sameList } from './same-list';

const isWithin = ({ home: [left, top], cols, rows }: WaterArea, window: Rect): boolean => rectShared(window, { left, top, right: left + cols * TILE_PX, bottom: top + rows * TILE_PX }) !== null;

const createJoinedWater = (): JoinedWater => {
  const known = new Map<number, WaterArea>(), now: JoinedWaterState = { window: null, place: null, made: '', version: 0, turn: 0, heights: [] };

  const learn = (area: number, tiles: AreaTiles | null): void => {
    const before = known.get(area);
    if (!tiles || (before && sameList(before.words, areaWords(tiles)) && sameList(before.palette, tiles.cgram))) return;
    known.set(area, readWaterArea(area, tiles));
    now.version += 1;
  };

  const look = (core: CoreLightFrame, beside: readonly number[]): void => {
    if (isWaterLoading(core)) return;
    now.turn += 1;
    const next = beside.find((area) => !known.has(area)) ?? beside[now.turn % Math.max(1, beside.length)];
    if (!known.has(core.area) || now.turn % 2 === 0) learn(core.area, core.tiles());
    else if (next !== undefined) learn(next, placeTiles(next) ?? (known.has(next) || core.submodule !== 0 ? null : core.nextTiles(next)));
  };

  const placeOver = (window: Rect, wanted: readonly number[]): WaterPlace | null => {
    const areas = wanted.flatMap((area) => known.get(area) ?? []).filter((area) => isWithin(area, window)), heights = areas.map(({ area }) => landHeights.get(area));
    const made = [now.version, window.left, window.top, window.right, window.bottom, ...areas.map(({ area }) => area)].join(), isHigher = heights.some((own, at) => own !== now.heights[at]);
    if (now.made === made && !isHigher) return now.place;
    const ground = joinedWaterGround(areas, window);
    Object.assign(now, { made, heights, place: ground && { ground, home: [window.left, window.top], isRoom: false } });
    return now.place;
  };

  const rest = (): void => {
    known.clear();
    Object.assign(now, { window: null, place: null, made: '', heights: [] });
  };

  return {
    isShown: () => now.window !== null,
    rest,
    follow: ({ core, left, top }: WaterLook) => {
      const beside = placeSources.around(SEEN_BESIDE.near + BESIDE_WINDOW), wanted = [core.area, ...beside];
      look(core, beside);
      now.window = windowOver({ left, top, right: left + core.mask.width, bottom: top + core.mask.height }, 'near', now.window);
      const place = placeOver(now.window, wanted);
      return { places: place ? [place] : [], shores: [...known.values()].filter(({ area }) => wanted.includes(area)).map(({ home, cols, rows }) => ({ home, width: cols * TILE_PX, height: rows * TILE_PX })) };
    },
  };
};

export { createJoinedWater };
