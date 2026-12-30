/* @layer bridge-wasm @kind logic */
import type { CoreLightFrame } from '../../shadow-casting/core-frame';
import { areaHome } from '../../shadow-casting/live-scene/area-home';
import { FIRST_SCROLL_STEP, LOOK_EVERY_FRAMES, NO_AREA, PAUSE_MODULE, TILES_READY_STEP } from '../../shadow-casting/live-scene/live-scene.constants';
import { areaWords, outdoorGround } from '../water-ground';
import type { KnownPlace, LiveWater, WaterLook, WaterPlace } from './live-water.type';
import { sameList } from './same-list';

const isLoading = ({ mainModule, submodule }: CoreLightFrame): boolean =>
  mainModule !== PAUSE_MODULE && submodule >= FIRST_SCROLL_STEP && submodule < TILES_READY_STEP;

const createLiveWater = (): LiveWater => {
  const now: { known: KnownPlace[]; sinceLook: number } = { known: [], sinceLook: 0 };

  const look = (core: CoreLightFrame): void => {
    const here = now.known.find(({ area }) => area === core.area);
    now.sinceLook += 1;
    if (isLoading(core) || (here && now.sinceLook < LOOK_EVERY_FRAMES)) return;
    now.sinceLook = 0;
    const tiles = core.tiles();
    if (!tiles) return;
    const words = areaWords(tiles);
    if (here && sameList(here.words, words)) return;
    now.known = [...now.known.filter((place) => place !== here).slice(-1), { area: core.area, words, ground: outdoorGround(tiles) }];
  };

  const places = ({ area, submodule }: CoreLightFrame): WaterPlace[] => now.known.flatMap((place) => {
    if (!place.ground || (submodule === 0 && place.area !== area)) return [];
    return [{ area: place.area, ground: place.ground, home: areaHome(place.area) }];
  });

  return {
    rest: () => { now.known = []; },
    follow: ({ core, colors, left, top, time }: WaterLook) => {
      if (!core.isFresh || core.area === NO_AREA || colors.entries.length !== core.mask.width * core.mask.height) return null;
      look(core);
      const shown = places(core);
      return shown.length > 0 ? { places: shown, mask: core.mask, colors, left, top, time } : null;
    },
  };
};

export { createLiveWater };
