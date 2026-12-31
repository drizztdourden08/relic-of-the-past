/* @layer bridge-wasm @kind logic */
import type { AreaTiles } from '../../shadow-casting/area-tiles';
import { areaHome } from '../../shadow-casting/live-scene/area-home';
import { areaWords, kindsOf, outdoorGround } from '../water-ground';
import { heldTiles } from './held-tiles';
import type { PlaceNow, TileBox } from './live-water.type';

const outsidePlace = (area: number, tiles: () => AreaTiles | null, box: TileBox | null = null): PlaceNow => ({
  key: area, isRoom: false, home: areaHome(area),
  read: () => {
    const now = tiles();
    if (!now) return null;
    const kinds = kindsOf('outdoors', now.cgram), held = heldTiles(now, box);
    return { tiles: now, words: areaWords(held), classes: kinds.classes, grounds: () => [outdoorGround(held, kinds)].filter((ground) => ground !== null) };
  },
});

export { outsidePlace };
