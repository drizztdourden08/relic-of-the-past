/* @layer bridge-wasm @kind logic */
import type { AreaTiles } from '../../shadow-casting/area-tiles';
import { areaHome } from '../../shadow-casting/live-scene/area-home';
import { areaWords, kindsOf, outdoorGround } from '../water-ground';
import type { PlaceNow } from './live-water.type';

const outsidePlace = (area: number, tiles: () => AreaTiles | null): PlaceNow => ({
  key: area, isRoom: false, home: areaHome(area),
  read: () => {
    const now = tiles();
    if (!now) return null;
    const kinds = kindsOf('outdoors', now.cgram);
    return { tiles: now, words: areaWords(now), classes: kinds.classes, grounds: () => [outdoorGround(now, kinds)].filter((ground) => ground !== null) };
  },
});

export { outsidePlace };
