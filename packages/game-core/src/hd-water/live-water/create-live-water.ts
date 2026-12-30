/* @layer bridge-wasm @kind logic */
import { shoresInView } from '../../land-end';
import type { CoreLightFrame } from '../../shadow-casting/core-frame';
import { FIRST_SCROLL_STEP, LOOK_EVERY_FRAMES, PAUSE_MODULE, TILES_READY_STEP } from '../../shadow-casting/live-scene/live-scene.constants';
import type { WaterPlace } from '../water-ground';
import { createLifeKeeper } from '../water-life';
import { shownWater } from '../water-parts';
import { ENTRY_PLANES } from './live-water.constants';
import type { KnownPlace, LiveWater, PlaceNow, PlaceTiles, WaterLook } from './live-water.type';
import { heightSteps } from './height-steps';
import { placeNow } from './place-now';
import { sameList } from './same-list';
import { withHeights } from './with-heights';

const isLoading = ({ mainModule, submodule, room }: CoreLightFrame): boolean =>
  !room && mainModule !== PAUSE_MODULE && submodule >= FIRST_SCROLL_STEP && submodule < TILES_READY_STEP;

const isSame = ({ submodule }: CoreLightFrame, here: KnownPlace, { words, classes }: PlaceTiles): boolean =>
  sameList(here.words, words) && (submodule !== 0 || sameList(here.classes, classes));

const createLiveWater = (): LiveWater => {
  const keeper = createLifeKeeper();
  const now: { known: KnownPlace[]; sinceLook: number } = { known: [], sinceLook: 0 };

  const look = ({ core, project }: WaterLook, { key, isRoom, home, read }: PlaceNow): void => {
    const here = now.known.find((place) => place.key === key);
    now.sinceLook += 1;
    if (isLoading(core) || (here && now.sinceLook < LOOK_EVERY_FRAMES)) return;
    now.sinceLook = 0;
    const found = read();
    if (!found || (here && isSame(core, here, found))) return;
    const { words, classes, grounds } = found;
    now.known = [...now.known.filter((place) => place !== here).slice(-1), { key, isRoom, home, words, classes, grounds: grounds(), nextHeights: heightSteps(core, project) }];
  };

  const places = ({ submodule }: CoreLightFrame, here: PlaceNow): WaterPlace[] => now.known.flatMap(({ key, isRoom, home, grounds }) => {
    if (isRoom !== here.isRoom || (key !== here.key && submodule === 0)) return [];
    return grounds.map((ground) => ({ ground, home, isRoom }));
  });

  return {
    rest: () => { now.known = []; },
    follow: (wanted: WaterLook) => {
      const { core, colors, drawnBox, goesOn, left, parts, top, time } = wanted;
      const here = placeNow(core);
      if (!here || !core.isFresh || colors.entries.length !== core.mask.width * core.mask.height * ENTRY_PLANES) return null;
      look(wanted, here);
      if (core.submodule === 0) now.known = now.known.map((place) => (place.key === here.key ? withHeights(place) : place));
      const found = places(core, here), shown = shownWater(parts, here.isRoom);
      if (found.length === 0 || !Object.values(shown).includes(true)) return null;
      const { data, width, height } = core.mask;
      const life = keeper.follow({ casts: core.casts, mask: data, entries: colors.entries, width, height, places: found, shown, left, top, time });
      return { places: found, mask: core.mask, colors, life, shown, drawnBox, goesOn: goesOn && !here.isRoom, shores: here.isRoom ? [] : shoresInView(core.lands, [left, top]), left, top, time };
    },
  };
};

export { createLiveWater };
