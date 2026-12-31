/* @layer bridge-wasm @kind logic */
import { copyTiles } from '../../land-builder/copy-tiles';
import type { AreaTiles } from '../../shadow-casting/area-tiles';
import { lightWants } from '../../shadow-casting/core-frame/light-wants';
import { tilesOfCore } from '../../shadow-casting/core-frame/tiles-of-core';
import { placeSources } from '../place-tiles';
import { areaRect } from '../places/area-rect';
import { MOST_PICTURE_BYTES, VIEW } from '../places/places.constants';
import { raised } from '../places/raised';
import type { LandPicturesOptions } from './create-land-pictures.type';
import { createPictureRooms } from './create-picture-rooms';
import { createPictureStore } from './create-picture-store';
import { drawPart } from './draw-part';
import type { Drawing } from './drawing.type';
import { fitting } from './fitting';
import { ABOVE } from './land-pictures.constants';
import type { LandPictures } from './land-pictures.type';
import { partsOf } from './parts-of';
import { screensOf } from './screens-of';

const createLandPictures = ({ core, second, flags, mostScreens }: LandPicturesOptions): LandPictures => {
  const rooms = createPictureRooms(), store = createPictureStore(rooms, mostScreens);
  const now: { wanted: readonly number[]; story: number; drawing: Drawing | null } = { wanted: [], story: -1, drawing: null };

  const rest = (): void => {
    if (now.drawing !== null) rooms.give(now.drawing.room);
    now.drawing = null;
  };

  const begin = (area: number): Drawing | null => {
    const rect = raised(areaRect(area)), at = second.copyFrom(core.bytes(), core.call('WasmFluidMemoryEnd'), MOST_PICTURE_BYTES), beside = (rect.width - VIEW.width) / 2;
    second.call('WasmFluidSleepBudget', beside, ABOVE);
    second.call('WasmLightSceneArm', lightWants.whenLit);
    if (second.call('WasmFluidSleepInArea', area, rect.x + beside, rect.y + ABOVE) !== 0) return null;
    return { area, tiles: null, rect, room: rooms.take(rect.width * rect.height), at, rest: partsOf(rect), figures: [], hasLight: false, hasEntries: false };
  };

  const finish = ({ area, tiles, rect, room, figures, hasLight, hasEntries }: Drawing): void => {
    const light = hasLight ? { mask: room.mask, entries: hasEntries ? room.entries : null, figures: Int16Array.from(figures) } : null;
    now.drawing = null;
    store.keep({ area, tiles, room, rect, pixels: room.pixels, light }, now.wanted);
  };

  const tilesNow = (area: number): AreaTiles | null => {
    const tiles = tilesOfCore(second, area);
    return tiles && copyTiles(tiles);
  };

  const clear = (): void => {
    rest();
    store.clear();
  };

  placeSources.kept = (area) => store.tilesOf(area) ?? (now.drawing?.area === area ? now.drawing.tiles : null);

  return {
    of: store.use,
    want: (areas, alsoWhenRoom = []) => { now.wanted = [...areas, ...fitting(alsoWhenRoom.filter((area) => !areas.includes(area)), mostScreens - screensOf(areas))]; },
    step: (story) => {
      if (story !== now.story) clear();
      now.story = story;
      const missing = now.wanted.find((area) => !store.has(area));
      now.drawing ??= missing === undefined ? null : begin(missing);
      const { drawing } = now, drawn = drawing?.rest.shift();
      if (drawing === null || drawn === undefined) return false;
      drawPart(second, drawing, { drawn, flags: flags() });
      drawing.tiles ??= tilesNow(drawing.area);
      if (drawing.rest.length === 0) finish(drawing);
      return true;
    },
    rest,
    clear,
  };
};

export { createLandPictures };
