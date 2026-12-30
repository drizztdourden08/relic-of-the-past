/* @layer bridge-wasm @kind logic */
import type { LandBuilder } from '../../land-builder';
import { nextLands } from '../../next-land';
import type { ShadowCastingProject } from '../../shadow-casting-types';
import { readAreaPixels } from '../area-tiles';
import type { CoreLightFrame } from '../core-frame';
import type { ShadowRenderer } from '../renderer';
import { changedCells } from './changed-cells';
import { changePlace } from './change-place';
import { createCrossing } from './create-crossing';
import { createPlaceShelf } from './create-place-shelf';
import { isLoading } from './is-loading';
import { LANDS_AHEAD, LOOK_AHEAD_FRAMES, NO_AREA } from './live-scene.constants';
import type { FreshTiles, LivePlaces } from './live-scene.type';
import { sameWords } from './same-words';

const createLivePlaces = (renderer: ShadowRenderer, builder: LandBuilder): LivePlaces => {
  const now: { fresh: FreshTiles | null; isAnew: boolean; sinceAhead: number } = { fresh: null, isAnew: false, sinceAhead: 0 };
  const crossing = createCrossing(), shelf = createPlaceShelf(renderer);

  const change = (fresh: FreshTiles): void => {
    now.fresh = null;
    if (!shelf.shown().includes(fresh.place)) return;
    const changed = changePlace(renderer, fresh);
    if (changed) {
      builder.renew(fresh.place.scene, changed.scene, changed.words);
      shelf.replace(fresh.place, changed);
    } else now.isAnew = true;
  };

  const look = (project: ShadowCastingProject, core: CoreLightFrame): void => {
    const shown = shelf.shown().find(({ area }) => area === core.area), tiles = core.tiles(), isKnown = shown?.project === project;
    if (!tiles || (isKnown && sameWords(shown.words, tiles))) return;
    if (isKnown && !now.isAnew) {
      now.fresh = { place: shown, words: tiles.words.slice(), pixels: readAreaPixels(tiles), changed: changedCells(shown.words, tiles) };
      return;
    }
    const built = builder.of({ area: core.area, project, tiles });
    if (!built) return;
    now.isAnew = false;
    shelf.arrive({ area: core.area, project, words: tiles.words.slice(), scene: built.scene });
  };

  const lookAhead = (project: ShadowCastingProject, core: CoreLightFrame): void => {
    now.sinceAhead = (now.sinceAhead + 1) % LOOK_AHEAD_FRAMES;
    if (now.sinceAhead !== 0 || core.submodule !== 0 || shelf.shown().length !== 1) return;
    for (const [at, { area, tiles: read }] of nextLands(core).slice(0, LANDS_AHEAD).entries()) {
      const tiles = read(), built = tiles ? builder.of({ area, project, tiles, isAhead: true }) : null;
      if (!built) return;
      if (at === 0) renderer.prepareScene(built.scene);
    }
  };

  const settle = ({ submodule, area }: CoreLightFrame, time: number): void => {
    const places = shelf.shown(), here = places.at(-1), isSettled = places.length > 1 && submodule === 0 && here?.area === area;
    if (crossing.isOver(isSettled, time) && here) shelf.show([here]);
  };

  return {
    list: shelf.shown,
    area: () => shelf.shown().at(-1)?.area ?? NO_AREA,
    follow: (project, core, time) => {
      if (now.fresh) change(now.fresh);
      else if (!isLoading(core)) look(project, core);
      settle(core, time);
      lookAhead(project, core);
    },
    clear: () => {
      now.fresh = null;
      now.isAnew = false;
      if (shelf.shown().length > 0) shelf.show([]);
    },
  };
};

export { createLivePlaces };
