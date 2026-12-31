/* @layer bridge-wasm @kind logic */
import { copyTiles } from '../../land-builder/copy-tiles';
import type { AreaTiles } from '../../shadow-casting/area-tiles';
import { tilesOfCore } from '../../shadow-casting/core-frame/tiles-of-core';
import { placeSources } from '../place-tiles';
import { areaRect } from '../places/area-rect';
import { MOST_PICTURE_BYTES, SCREEN, VIEW } from '../places/places.constants';
import { raised } from '../places/raised';
import type { LandPicturesOptions } from './create-land-pictures.type';
import { createPictureRooms } from './create-picture-rooms';
import { drawPart } from './draw-part';
import type { Drawing } from './drawing.type';
import { fitting } from './fitting';
import { ABOVE } from './land-pictures.constants';
import type { LandPicture, LandPictures } from './land-pictures.type';
import { partsOf } from './parts-of';
import { screensOf } from './screens-of';

const createLandPictures = ({ core, second, flags, mostScreens }: LandPicturesOptions): LandPictures => {
  const known = new Map<number, LandPicture>(), rooms = createPictureRooms();
  const now: { wanted: readonly number[]; story: number; uses: number; drawing: Drawing | null } = { wanted: [], story: -1, uses: 0, drawing: null };

  const giveUp = ({ area, room }: LandPicture): void => {
    known.delete(area);
    rooms.give(room);
  };

  const giveUpOld = (): void => {
    const byAge = [...known.values()].sort((a, b) => a.usedAt - b.usedAt);
    let screens = byAge.reduce((sum, { room }) => sum + room.size / (SCREEN * SCREEN), 0);
    for (const picture of byAge) {
      if (screens <= mostScreens) return;
      if (now.wanted.includes(picture.area)) continue;
      giveUp(picture);
      screens -= picture.room.size / (SCREEN * SCREEN);
    }
  };

  const rest = (): void => {
    if (now.drawing !== null) rooms.give(now.drawing.room);
    now.drawing = null;
  };

  const begin = (area: number): Drawing | null => {
    const rect = raised(areaRect(area)), at = second.copyFrom(core.bytes(), core.call('WasmFluidMemoryEnd'), MOST_PICTURE_BYTES), beside = (rect.width - VIEW.width) / 2;
    second.call('WasmFluidSleepBudget', beside, ABOVE);
    if (second.call('WasmFluidSleepInArea', area, rect.x + beside, rect.y + ABOVE) !== 0) return null;
    return { area, tiles: null, rect, room: rooms.take(rect.width * rect.height), at, rest: partsOf(rect), figures: [], hasLight: false, hasEntries: false };
  };

  const finish = ({ area, tiles, rect, room, figures, hasLight, hasEntries }: Drawing): void => {
    const light = hasLight ? { mask: room.mask, entries: hasEntries ? room.entries : null, figures: Int16Array.from(figures) } : null;
    now.uses += 1;
    now.drawing = null;
    known.set(area, { area, tiles, usedAt: now.uses, room, rect, pixels: room.pixels, light });
    giveUpOld();
  };

  const tilesNow = (): AreaTiles | null => {
    const tiles = tilesOfCore(second);
    return tiles && copyTiles(tiles);
  };

  const clear = (): void => {
    rest();
    [...known.values()].forEach(giveUp);
  };

  placeSources.kept = (area) => known.get(area)?.tiles ?? (now.drawing?.area === area ? now.drawing.tiles : null);

  return {
    of: (area) => {
      const picture = known.get(area);
      if (picture) picture.usedAt = now.uses += 1;
      return picture;
    },
    want: (areas, alsoWhenRoom = []) => { now.wanted = [...areas, ...fitting(alsoWhenRoom.filter((area) => !areas.includes(area)), mostScreens - screensOf(areas))]; },
    step: (story) => {
      if (story !== now.story) clear();
      now.story = story;
      const missing = now.wanted.find((area) => !known.has(area));
      now.drawing ??= missing === undefined ? null : begin(missing);
      const { drawing } = now, drawn = drawing?.rest.shift();
      if (drawing === null || drawn === undefined) return false;
      drawPart(second, drawing, { drawn, flags: flags() });
      drawing.tiles ??= tilesNow();
      if (drawing.rest.length === 0) finish(drawing);
      return true;
    },
    rest,
    clear,
  };
};

export { createLandPictures };
