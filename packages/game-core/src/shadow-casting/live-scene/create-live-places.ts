/* @layer bridge-wasm @kind logic */
import type { ShadowCastingProject } from '../../shadow-casting-types';
import { readAreaPixels } from '../area-tiles';
import type { CoreLightFrame } from '../core-frame';
import { buildLightScene } from '../height-scene';
import type { ShadowRenderer } from '../renderer';
import { FIRST_SCROLL_STEP, LOOK_EVERY_FRAMES, NO_AREA, PAUSE_MODULE, TILES_READY_STEP } from './live-scene.constants';
import type { LivePlace, LivePlaces } from './live-scene.type';
import { sameWords } from './same-words';

const isLoading = ({ mainModule, submodule }: CoreLightFrame): boolean =>
  mainModule !== PAUSE_MODULE && submodule >= FIRST_SCROLL_STEP && submodule < TILES_READY_STEP;

const createLivePlaces = (renderer: ShadowRenderer): LivePlaces => {
  let places: LivePlace[] = [];
  let sinceLook = 0;
  const show = (next: LivePlace[]): void => {
    places = next;
    renderer.setScenes(next.map(({ scene }) => scene));
  };

  const look = (project: ShadowCastingProject, core: CoreLightFrame): void => {
    const known = places.find(({ area }) => area === core.area);
    const isNew = known?.project !== project;
    sinceLook += 1;
    if (!isNew && sinceLook < LOOK_EVERY_FRAMES) return;
    sinceLook = 0;
    const screen = project.screens[core.area], tiles = core.tiles();
    if (!screen || !tiles || (!isNew && sameWords(known.words, tiles))) return;
    const scene = buildLightScene(project, screen, readAreaPixels(tiles));
    show([...places.filter(({ area }) => area !== core.area).slice(-1), { area: core.area, project, scene, words: tiles.words.slice() }]);
  };

  return {
    list: () => places,
    area: () => places.at(-1)?.area ?? NO_AREA,
    follow: (project, core) => {
      if (!isLoading(core)) look(project, core);
      const here = places.at(-1);
      if (places.length > 1 && core.submodule === 0 && here) show([here]);
    },
    clear: () => { if (places.length > 0) show([]); },
  };
};

export { createLivePlaces };
