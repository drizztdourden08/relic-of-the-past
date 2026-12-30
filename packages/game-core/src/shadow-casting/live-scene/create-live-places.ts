/* @layer bridge-wasm @kind logic */
import type { ShadowCastingProject } from '../../shadow-casting-types';
import { readAreaPixels } from '../area-tiles';
import type { AreaTiles } from '../area-tiles';
import type { CoreLightFrame } from '../core-frame';
import { sceneInSteps } from '../height-scene';
import type { ShadowRenderer } from '../renderer';
import { changedCells } from './changed-cells';
import { changePlace } from './change-place';
import { createCrossing } from './create-crossing';
import { createPlaceShelf } from './create-place-shelf';
import { FIRST_SCROLL_STEP, NO_AREA, PAUSE_MODULE, REBUILD_MS, TILES_READY_STEP } from './live-scene.constants';
import type { ComingPlace, FreshTiles, LivePlaces } from './live-scene.type';
import { sameWords } from './same-words';

const isLoading = ({ mainModule, submodule }: CoreLightFrame): boolean =>
  mainModule !== PAUSE_MODULE && submodule >= FIRST_SCROLL_STEP && submodule < TILES_READY_STEP;

const createLivePlaces = (renderer: ShadowRenderer): LivePlaces => {
  const now: { coming: ComingPlace | null; fresh: FreshTiles | null } = { coming: null, fresh: null };
  const crossing = createCrossing(), shelf = createPlaceShelf(renderer);

  const build = (project: ShadowCastingProject, area: number, tiles: AreaTiles): void => {
    const screen = project.screens[area];
    if (screen) now.coming = { area, project, words: tiles.words.slice(), scene: null, next: sceneInSteps(project, screen, readAreaPixels(tiles)) };
  };

  const goOn = (coming: ComingPlace): void => {
    const { next, scene, ...place } = coming, from = performance.now();
    if (scene) {
      now.coming = null;
      shelf.arrive({ ...place, scene });
      return;
    }
    const isRebuilt = shelf.shown().some(({ area }) => area === coming.area);
    do coming.scene = next(); while (isRebuilt && !coming.scene && performance.now() - from < REBUILD_MS);
  };

  const change = (fresh: FreshTiles, project: ShadowCastingProject, core: CoreLightFrame): void => {
    now.fresh = null;
    if (!shelf.shown().includes(fresh.place)) return;
    const changed = changePlace(renderer, fresh), tiles = changed ? null : core.tiles();
    if (changed) shelf.replace(fresh.place, changed);
    if (tiles) build(project, core.area, tiles);
  };

  const look = (project: ShadowCastingProject, core: CoreLightFrame): void => {
    const shown = shelf.shown().find(({ area }) => area === core.area), isNew = shown?.project !== project, tiles = core.tiles();
    if (!tiles || (!isNew && sameWords(shown.words, tiles))) return;
    const known = shelf.kept().find((place) => place.area === core.area && place.project === project && sameWords(place.words, tiles));
    if (known) shelf.arrive(known);
    else if (isNew) build(project, core.area, tiles);
    else now.fresh = { place: shown, words: tiles.words.slice(), pixels: readAreaPixels(tiles), changed: changedCells(shown.words, tiles) };
  };

  const settle = ({ submodule, area }: CoreLightFrame, time: number): void => {
    const places = shelf.shown(), here = places.at(-1), isSettled = places.length > 1 && submodule === 0 && here?.area === area;
    if (crossing.isOver(isSettled, time) && here) shelf.show([here]);
  };

  return {
    list: shelf.shown,
    area: () => shelf.shown().at(-1)?.area ?? NO_AREA,
    follow: (project, core, time) => {
      if (now.coming && now.coming.area !== core.area) now.coming = null;
      if (now.coming) goOn(now.coming);
      else if (now.fresh) change(now.fresh, project, core);
      else if (!isLoading(core)) look(project, core);
      settle(core, time);
    },
    clear: () => {
      now.coming = null;
      now.fresh = null;
      if (shelf.shown().length > 0) shelf.show([]);
    },
  };
};

export { createLivePlaces };
