/* @layer bridge-wasm @kind logic */
import type { CoreLightFrame } from '../../shadow-casting/core-frame';
import { FIRST_SCROLL_STEP, LOOK_EVERY_FRAMES, PAUSE_MODULE, TILES_READY_STEP } from '../../shadow-casting/live-scene/live-scene.constants';
import { feetOf } from './feet-of';
import { ENTRY_PLANES } from './live-water.constants';
import type { KnownPlace, LiveWater, PlaceNow, PlaceTiles, WaterLook, WaterPlace } from './live-water.type';
import { placeNow } from './place-now';
import { sameList } from './same-list';

const isLoading = ({ mainModule, submodule, room }: CoreLightFrame): boolean =>
  !room && mainModule !== PAUSE_MODULE && submodule >= FIRST_SCROLL_STEP && submodule < TILES_READY_STEP;

const isSame = ({ submodule }: CoreLightFrame, here: KnownPlace, { words, classes }: PlaceTiles): boolean =>
  sameList(here.words, words) && (submodule !== 0 || sameList(here.classes, classes));

const createLiveWater = (): LiveWater => {
  const now: { known: KnownPlace[]; sinceLook: number } = { known: [], sinceLook: 0 };

  const look = (core: CoreLightFrame, { key, isRoom, home, read }: PlaceNow): void => {
    const here = now.known.find((place) => place.key === key);
    now.sinceLook += 1;
    if (isLoading(core) || (here && now.sinceLook < LOOK_EVERY_FRAMES)) return;
    now.sinceLook = 0;
    const found = read();
    if (!found || (here && isSame(core, here, found))) return;
    const { words, classes, grounds } = found;
    now.known = [...now.known.filter((place) => place !== here).slice(-1), { key, isRoom, home, words, classes, grounds: grounds() }];
  };

  const places = ({ submodule }: CoreLightFrame, here: PlaceNow): WaterPlace[] => now.known.flatMap(({ key, isRoom, home, grounds }) => {
    if (isRoom !== here.isRoom || (key !== here.key && submodule === 0)) return [];
    return grounds.map((ground) => ({ ground, home, isRoom }));
  });

  return {
    rest: () => { now.known = []; },
    follow: ({ core, colors, left, top, time }: WaterLook) => {
      const here = placeNow(core);
      if (!here || !core.isFresh || colors.entries.length !== core.mask.width * core.mask.height * ENTRY_PLANES) return null;
      look(core, here);
      const shown = places(core, here);
      return shown.length > 0 ? { places: shown, mask: core.mask, colors, feet: feetOf(core), left, top, time } : null;
    },
  };
};

export { createLiveWater };
