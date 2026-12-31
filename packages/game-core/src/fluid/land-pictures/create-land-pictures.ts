/* @layer bridge-wasm @kind logic */
import { areaRect } from '../places/area-rect';
import { MOST_PICTURE_BYTES, SCREEN } from '../places/places.constants';
import { raised } from '../places/raised';
import type { LandPicturesOptions } from './create-land-pictures.type';
import { copyTiles } from '../../land-builder/copy-tiles';
import { tilesOfCore } from '../../shadow-casting/core-frame/tiles-of-core';
import { placeSources } from '../place-tiles';
import { drawArea } from './draw-area';
import { ABOVE, BESIDE } from './land-pictures.constants';
import type { LandPicture, LandPictures } from './land-pictures.type';

const screensOf = ({ rect }: LandPicture): number => (rect.width * rect.height) / (SCREEN * SCREEN);

const createLandPictures = ({ core, second, flags, mostScreens }: LandPicturesOptions): LandPictures => {
  const known = new Map<number, LandPicture>();
  const now: { wanted: readonly number[]; story: number; uses: number } = { wanted: [], story: -1, uses: 0 };

  const giveUpOld = (): void => {
    const byAge = [...known.values()].sort((a, b) => a.usedAt - b.usedAt);
    let screens = byAge.reduce((sum, picture) => sum + screensOf(picture), 0);
    for (const picture of byAge) {
      if (screens <= mostScreens) return;
      if (now.wanted.includes(picture.area)) continue;
      known.delete(picture.area);
      screens -= screensOf(picture);
    }
  };

  const make = (area: number): boolean => {
    const rect = raised(areaRect(area)), pixels = second.copyFrom(core.bytes(), core.call('WasmFluidMemoryEnd'), MOST_PICTURE_BYTES);
    second.call('WasmFluidSleepBudget', BESIDE, ABOVE);
    if (second.call('WasmFluidSleepInArea', area, rect.x + BESIDE, rect.y + ABOVE) !== 0) return false;
    now.uses += 1;
    const drawn = drawArea(second, rect, pixels, flags()), tiles = tilesOfCore(second);
    known.set(area, { area, usedAt: now.uses, tiles: tiles && copyTiles(tiles), ...drawn });
    giveUpOld();
    return true;
  };

  placeSources.kept = (area) => known.get(area)?.tiles ?? null;

  return {
    of: (area) => {
      const picture = known.get(area);
      if (picture) picture.usedAt = now.uses += 1;
      return picture;
    },
    want: (areas) => { now.wanted = areas; },
    step: (story) => {
      if (story !== now.story) known.clear();
      now.story = story;
      const missing = now.wanted.find((area) => !known.has(area));
      return missing !== undefined && make(missing);
    },
    clear: () => known.clear(),
  };
};

export { createLandPictures };
