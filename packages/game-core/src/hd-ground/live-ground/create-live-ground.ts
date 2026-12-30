/* @layer bridge-wasm @kind logic */
import type { AreaTiles } from '../../shadow-casting/area-tiles';
import type { CoreLightFrame } from '../../shadow-casting/core-frame';
import { areaHome } from '../../shadow-casting/live-scene/area-home';
import { FIRST_SCROLL_STEP, NO_AREA, PAUSE_MODULE, TILES_READY_STEP } from '../../shadow-casting/live-scene/live-scene.constants';
import type { GroundPlace } from '../ground-bake';
import { kindsInSteps, patchKinds } from '../ground-kinds';
import { createFollowMovers, footOf } from '../ground-movers';
import { nextWind } from '../ground-sway';
import { changedCells } from './changed-cells';
import { ENTRY_BYTES, KEPT_GROUNDS, LOOK_EVERY_PICTURES, NO_WIND, STEP_BUDGET_MS } from './live-ground.constants';
import type { ComingGround, GroundAhead, GroundLook, KnownGround, LiveGround } from './live-ground.type';
import { markOf } from './mark-of';
import { shownTiles } from './shown-tiles';

const isLoading = ({ mainModule, submodule }: CoreLightFrame): boolean =>
  mainModule !== PAUSE_MODULE && submodule >= FIRST_SCROLL_STEP && submodule < TILES_READY_STEP;

const canShow = ({ core, colors }: GroundLook): boolean =>
  !core.room && core.isFresh && core.area !== NO_AREA && colors.entries.length === core.mask.width * core.mask.height * ENTRY_BYTES;

const createLiveGround = (): LiveGround => {
  const now: { known: KnownGround[]; coming: ComingGround | null; sinceLook: number } = { known: [], coming: null, sinceLook: 0 };
  const moversAt = createFollowMovers();
  let wind = NO_WIND;
  const knownOf = (area: number): KnownGround | undefined => now.known.find(({ place }) => place.key === area);

  const build = (area: number, tiles: AreaTiles | null): void => {
    if (tiles) now.coming = { area, mark: markOf(tiles), next: kindsInSteps(tiles) };
  };

  const compare = (here: KnownGround, tiles: AreaTiles): void => {
    const mark = markOf(tiles), { key, ground, version } = here.place;
    const changed = mark.inks === here.mark.inks ? changedCells(here.mark.words, mark.words, tiles.cols) : 'all';
    if (changed === 'none') return;
    if (changed === 'all') {
      build(key, tiles);
      return;
    }
    here.mark = mark;
    here.place = { ...here.place, version: version + 1, changed: patchKinds(ground, tiles, changed) };
  };

  const goOn = ({ area, mark, next }: ComingGround): void => {
    const end = performance.now() + STEP_BUDGET_MS;
    let ground = next();
    while (!ground && performance.now() < end) ground = next();
    if (!ground) return;
    const place = { key: area, home: areaHome(area), ground, version: 0, changed: null };
    now.known = [...now.known.filter((known) => known.place.key !== area), { place, mark }].slice(-KEPT_GROUNDS);
    now.coming = null;
  };

  const look = (core: CoreLightFrame): void => {
    const here = knownOf(core.area);
    now.sinceLook += 1;
    if (isLoading(core) || (here && now.sinceLook < LOOK_EVERY_PICTURES)) return;
    now.sinceLook = 0;
    const tiles = shownTiles(core.tiles());
    if (here && tiles) compare(here, tiles);
    else build(core.area, tiles);
  };

  const placesAhead = (ahead: GroundAhead | null): GroundPlace[] => {
    const next = ahead ? knownOf(ahead.area) : undefined;
    if (ahead && !next && !now.coming) build(ahead.area, shownTiles(ahead.tiles()));
    return next ? [next.place] : [];
  };

  return {
    rest: () => {
      now.known = [];
      now.coming = null;
    },
    follow: (wanted) => {
      if (!canShow(wanted)) return null;
      const { core, colors, ahead, weather, isStill, left, top, time } = wanted;
      if (now.coming && now.coming.area !== core.area && now.coming.area !== ahead?.area) now.coming = null;
      if (now.coming) goOn(now.coming);
      else look(core);
      const shown = now.known.map(({ place }) => place).filter(({ key }) => key === core.area || core.submodule !== 0);
      wind = nextWind(wind, core.isRaining ? { ...weather, rain: 1 } : weather, time);
      return {
        shown, ahead: knownOf(core.area) ? placesAhead(ahead) : [], mask: core.mask, colors, left, top, time, wind, isStill,
        movers: moversAt({ casts: core.casts, left, top, time }), footRows: core.casts.map(footOf),
      };
    },
  };
};

export { createLiveGround };
