/* @layer bridge-wasm @kind logic */
import type { ShadowCastingProject } from '../../shadow-casting-types';
import { readAreaPixels } from '../area-tiles';
import type { AreaTiles } from '../area-tiles';
import type { CoreLightFrame } from '../core-frame';
import { sceneInSteps } from '../height-scene';
import type { ShadowRenderer } from '../renderer';
import { CROSSING_MS } from '../renderer/renderer.constants';
import { FIRST_SCROLL_STEP, KEPT_PLACES, LOOK_EVERY_FRAMES, NO_AREA, PAUSE_MODULE, TILES_READY_STEP } from './live-scene.constants';
import type { ComingPlace, LivePlace, LivePlaces } from './live-scene.type';
import { sameWords } from './same-words';

const isLoading = ({ mainModule, submodule }: CoreLightFrame): boolean =>
  mainModule !== PAUSE_MODULE && submodule >= FIRST_SCROLL_STEP && submodule < TILES_READY_STEP;

const createLivePlaces = (renderer: ShadowRenderer): LivePlaces => {
  const now: { places: LivePlace[]; kept: LivePlace[]; coming: ComingPlace | null; sinceLook: number; settledFrom: number | null } = { places: [], kept: [], coming: null, sinceLook: 0, settledFrom: null };

  const show = (places: LivePlace[]): void => {
    now.places = places;
    renderer.setScenes(places.map(({ scene }) => scene));
  };

  const arrive = (place: LivePlace): void => {
    const others = (list: readonly LivePlace[]): LivePlace[] => list.filter(({ area }) => area !== place.area);
    now.kept = [...others(now.kept), place].slice(-KEPT_PLACES);
    now.coming = null;
    show([...others(now.places).slice(-1), place]);
  };

  const build = (project: ShadowCastingProject, area: number, tiles: AreaTiles): void => {
    const screen = project.screens[area];
    if (!screen) return;
    now.coming = { area, project, words: tiles.words.slice(), scene: null, next: sceneInSteps(project, screen, readAreaPixels(tiles)) };
  };

  const goOn = (coming: ComingPlace): void => {
    const { next, scene, ...place } = coming;
    if (scene) arrive({ ...place, scene });
    else coming.scene = next();
  };

  const look = (project: ShadowCastingProject, core: CoreLightFrame): void => {
    const shown = now.places.find(({ area }) => area === core.area);
    const isNew = shown?.project !== project;
    now.sinceLook += 1;
    if (!isNew && now.sinceLook < LOOK_EVERY_FRAMES) return;
    now.sinceLook = 0;
    const tiles = core.tiles();
    if (!tiles || (!isNew && sameWords(shown.words, tiles))) return;
    const known = now.kept.find((place) => place.area === core.area && place.project === project && sameWords(place.words, tiles));
    if (known) arrive(known);
    else build(project, core.area, tiles);
  };

  const settle = ({ submodule, area }: CoreLightFrame, time: number): void => {
    const here = now.places.at(-1);
    if (now.places.length < 2 || submodule !== 0 || here?.area !== area) {
      now.settledFrom = null;
      return;
    }
    now.settledFrom ??= time;
    if (time - now.settledFrom > CROSSING_MS) show([here]);
  };

  return {
    list: () => now.places,
    area: () => now.places.at(-1)?.area ?? NO_AREA,
    follow: (project, core, time) => {
      if (now.coming && now.coming.area !== core.area) now.coming = null;
      if (now.coming) goOn(now.coming);
      else if (!isLoading(core)) look(project, core);
      settle(core, time);
    },
    clear: () => {
      now.coming = null;
      if (now.places.length > 0) show([]);
    },
  };
};

export { createLivePlaces };
