/* @layer bridge-wasm @kind logic */
import { areaTilesNow, isLandLoading, landsAround, layersReady } from '../../fluid/place-tiles';
import { createExitWater } from './create-exit-water';
import { samePictures } from '../../land-builder';
import { STILL_WORDS } from '../../land-builder/land-builder.constants';
import type { AreaTiles } from '../../shadow-casting/area-tiles';
import type { CoreLightFrame } from '../../shadow-casting/core-frame';
import { rectShared, SEEN_BESIDE, windowOver } from '../../shadow-casting/joined-land';
import type { Rect } from '../../shadow-casting/joined-land';
import { landHeights } from '../../shadow-casting/live-scene/land-heights';
import { TILE_PX } from '../../shadow-casting/area-tiles';
import { joinedWaterGround, readWaterArea } from '../joined-water';
import type { WaterArea } from '../joined-water';
import type { WaterPlace } from '../water-ground';
import { BESIDE_WINDOW, FIRST_WATER_COLOR, LOOK_EVERY, WATER_COLORS_END } from './live-water.constants';
import type { JoinedWater, JoinedWaterState, WaterLook } from './live-water.type';

const isSameArea = ({ words, pictures, palette, cols, rows }: WaterArea, tiles: AreaTiles): boolean => {
  if (cols !== tiles.cols) return false;
  for (let entry = FIRST_WATER_COLOR; entry < WATER_COLORS_END; entry += 1) if (palette[entry] !== tiles.cgram[entry]) return false;
  for (let row = 0; row < rows; row += 1) for (let col = 0; col < cols; col += 1) if (words[row * cols + col] !== tiles.words[row * tiles.stride + col]) return false;
  return samePictures(pictures, tiles);
};

const hasMovedOn = ({ moving }: WaterArea, { vram, tileBase }: AreaTiles): boolean => moving?.some((word, at) => word !== vram[tileBase + STILL_WORDS + at]) ?? false;

const isWithin = ({ home: [left, top], cols, rows }: WaterArea, window: Rect): boolean => rectShared(window, { left, top, right: left + cols * TILE_PX, bottom: top + rows * TILE_PX }) !== null;

const createJoinedWater = (): JoinedWater => {
  const known = new Map<number, WaterArea>(), now: JoinedWaterState = { window: null, place: null, areas: [], turn: 0, heights: [], next: null };

  const learn = (area: number, tiles: AreaTiles | null): void => {
    const before = known.get(area);
    if (!tiles) return;
    const isSame = before !== undefined && isSameArea(before, tiles);
    if (isSame && !hasMovedOn(before, tiles)) return;
    known.set(area, readWaterArea(area, tiles, isSame));
  };

  const look = (core: CoreLightFrame, beside: readonly number[]): void => {
    if (isLandLoading(core)) return;
    now.turn += 1;
    const next = beside.find((area) => !known.has(area)) ?? beside[Math.floor(now.turn / (LOOK_EVERY * 2)) % Math.max(1, beside.length)];
    if (now.turn % LOOK_EVERY !== 0 && known.has(core.area)) return;
    if (!known.has(core.area) || now.turn % (LOOK_EVERY * 2) === 0) learn(core.area, areaTilesNow(core, core.area, false));
    else if (next !== undefined) learn(next, areaTilesNow(core, next, known.has(next)));
  };

  const goOn = (window: Rect, rush: boolean): WaterPlace | null => {
    const { next } = now;
    if (!next) return now.place;
    let ground = next();
    while (!ground && !now.place && rush) ground = next();
    if (ground) Object.assign(now, { next: null, place: { ground, home: [window.left, window.top], isRoom: false } });
    return now.place;
  };

  const placeOver = (window: Rect, wanted: readonly number[], rush = true): WaterPlace | null => {
    const areas = wanted.flatMap((area) => known.get(area) ?? []).filter((area) => isWithin(area, window)), heights = areas.map(({ area }) => landHeights.get(area));
    if (now.window !== window || areas.length !== now.areas.length || areas.some((area, at) => area !== now.areas[at] || heights[at] !== now.heights[at])) {
      const isWet = areas.some(({ hasWater }) => hasWater);
      Object.assign(now, { window, areas, heights, next: isWet ? joinedWaterGround(areas, window) : null, place: isWet ? now.place : null });
    }
    return goOn(window, rush);
  };

  const rest = (): void => {
    layersReady.delete('water');
    known.clear();
    Object.assign(now, { window: null, place: null, areas: [], heights: [], next: null });
  };

  const exit = createExitWater({
    learn, rest, known: (area) => known.has(area), window: () => now.window, over: (window, area) => placeOver(window, [area], false),
  });
  return {
    takesExit: exit.takesExit,
    warmExit: exit.warmExit,
    isShown: () => now.window !== null,
    rest: () => { exit.clear(); rest(); },
    prepare: (core) => look(core, landsAround(SEEN_BESIDE.water + BESIDE_WINDOW)),
    follow: ({ core, left, top }: WaterLook) => {
      const beside = landsAround(SEEN_BESIDE.water + BESIDE_WINDOW), wanted = [core.area, ...beside].sort((one, other) => one - other);
      layersReady.set('water', (area) => known.has(area));
      look(core, beside);
      const window = windowOver({ left, top, right: left + core.mask.width, bottom: top + core.mask.height }, 'water', now.window);
      const place = placeOver(window, wanted);
      return { places: place ? [place] : [], shores: [...known.values()].filter(({ area }) => wanted.includes(area)).map(({ home, cols, rows }) => ({ home, width: cols * TILE_PX, height: rows * TILE_PX })) };
    },
  };
};

export { createJoinedWater };
