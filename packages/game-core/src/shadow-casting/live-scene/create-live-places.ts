/* @layer bridge-wasm @kind logic */
import type { ShadowCastingProject } from '../../shadow-casting-types';
import { readAreaPixels } from '../area-tiles';
import type { CoreLightFrame } from '../core-frame';
import type { ShadowRenderer } from '../renderer';
import { changedCells } from './changed-cells';
import { changePlace } from './change-place';
import { comingPlace } from './coming-place';
import { createCrossing } from './create-crossing';
import { createPlaceShelf } from './create-place-shelf';
import { LOADING_STEPS, NO_AREA, SCROLL_MODULES } from './live-scene.constants';
import type { ComingPlace, FreshTiles, LivePlaces } from './live-scene.type';
import { sameWords } from './same-words';
import { stepPlace } from './step-place';

const isLoading = ({ mainModule, submodule }: CoreLightFrame): boolean =>
  SCROLL_MODULES.has(mainModule) && LOADING_STEPS.has(submodule);

const createLivePlaces = (renderer: ShadowRenderer): LivePlaces => {
  const now: { coming: ComingPlace | null; fresh: FreshTiles | null } = { coming: null, fresh: null };
  const crossing = createCrossing(), shelf = createPlaceShelf(renderer);

  const arrive = ({ area, project, words, scene }: ComingPlace): void => {
    if (!scene) return;
    now.coming = null;
    shelf.arrive({ area, project, words, scene });
  };

  const goOn = (coming: ComingPlace, isHurry: boolean): void => {
    const isBuilt = coming.scene !== null;
    if (!isBuilt) stepPlace(coming, { isHurry, isRebuilt: shelf.shown().some(({ area }) => area === coming.area) });
    if (isBuilt || isHurry) arrive(coming);
  };

  const change = (fresh: FreshTiles, project: ShadowCastingProject, core: CoreLightFrame): void => {
    now.fresh = null;
    if (!shelf.shown().includes(fresh.place)) return;
    const changed = changePlace(renderer, fresh), tiles = changed ? null : core.tiles();
    if (changed) shelf.replace(fresh.place, changed);
    if (tiles) now.coming = comingPlace(project, core.area, tiles);
  };

  const look = (project: ShadowCastingProject, core: CoreLightFrame): void => {
    const shown = shelf.shown().find(({ area }) => area === core.area), isNew = shown?.project !== project, tiles = core.tiles();
    if (!tiles || (!isNew && sameWords(shown.words, tiles))) return;
    const known = shelf.kept().find((place) => place.area === core.area && place.project === project && sameWords(place.words, tiles));
    if (known) shelf.arrive(known);
    else if (isNew) now.coming = comingPlace(project, core.area, tiles);
    else now.fresh = { place: shown, words: tiles.words.slice(), pixels: readAreaPixels(tiles), changed: changedCells(shown.words, tiles) };
  };

  const settle = ({ submodule, area }: CoreLightFrame, time: number): void => {
    const places = shelf.shown(), here = places.at(-1), isSettled = places.length > 1 && submodule === 0 && here?.area === area;
    if (crossing.isOver(isSettled, time) && here) shelf.show([here]);
  };

  return {
    list: shelf.shown,
    area: () => shelf.shown().at(-1)?.area ?? NO_AREA,
    follow: (project, core, { time, isHurry }) => {
      if (now.coming && now.coming.area !== core.area) now.coming = null;
      if (now.coming) goOn(now.coming, isHurry);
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
