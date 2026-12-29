/* @layer bridge-wasm @kind logic */
import type { ShadowCastingProject, ShadowMood } from '../../shadow-casting-types';
import { readAreaPixels } from '../area-tiles';
import { standingCasts } from '../core-frame';
import type { CoreLightFrame } from '../core-frame';
import { buildLightScene } from '../height-scene';
import type { LightScene } from '../height-scene';
import { isCut } from './is-cut';
import { AREA_GRID, AREA_PX, FADE_PER_MS, LIT_MODULES, LONGEST_STEP_MS, LOOK_EVERY_FRAMES, NO_AREA, PAUSE_MODULE } from './live-scene.constants';
import type { LiveFrame, LiveScene, LiveState, ShadowRenderer } from './live-scene.type';
import { pickMood } from './pick-mood';
import { sameWords } from './same-words';

const isLit = (project: ShadowCastingProject, { area, isFresh, mainModule, submodule }: CoreLightFrame): boolean => {
  if (!isFresh || !project.screens[area]?.isFinished) return false;
  return mainModule === PAUSE_MODULE || (LIT_MODULES.has(mainModule) && submodule === 0);
};

const createLiveScene = (renderer: ShadowRenderer): LiveScene => {
  const state: LiveState = { area: NO_AREA, words: null, project: null, strength: 0, mood: null, lastTime: 0, sinceLook: 0 };
  const built: { scene: LightScene | null } = { scene: null };

  const look = (project: ShadowCastingProject, core: CoreLightFrame): void => {
    const isNew = state.area !== core.area || state.project !== project;
    state.sinceLook += 1;
    if (!isNew && state.sinceLook < LOOK_EVERY_FRAMES) return;
    state.sinceLook = 0;
    const screen = project.screens[core.area];
    const tiles = core.tiles();
    if (!screen || !tiles || (!isNew && sameWords(state.words, tiles))) return;
    built.scene = buildLightScene(project, screen, readAreaPixels(tiles));
    renderer.setScene(built.scene);
    Object.assign(state, { area: core.area, project, words: tiles.words.slice() });
  };

  const fade = (isWanted: boolean, time: number): void => {
    const step = Math.min(LONGEST_STEP_MS, time - state.lastTime) * FADE_PER_MS;
    state.lastTime = time;
    state.strength = Math.min(1, Math.max(0, state.strength + (isWanted ? step : -step)));
  };

  const rest = (): void => {
    if (state.strength === 0 && state.area === NO_AREA) return;
    Object.assign(state, { area: NO_AREA, words: null, strength: 0 });
    built.scene = null;
    renderer.setScene(null);
    renderer.clear();
  };

  const show = (scene: LightScene, mood: ShadowMood, { core, view, time }: LiveFrame): void => {
    state.mood = mood;
    const left = view.left - (state.area % AREA_GRID) * AREA_PX;
    const top = view.top - (Math.floor(state.area / AREA_GRID) % AREA_GRID) * AREA_PX;
    renderer.render({
      picture: view.picture, view: { left, top, width: view.width, height: view.height }, mask: core.mask,
      casts: standingCasts(core.casts, { left, top }, scene), mood, time, strength: state.strength,
    });
  };

  const follow = ({ project, core, time }: LiveFrame): void => {
    const isWanted = isLit(project, core);
    if (isCut(state.area, core)) state.strength = 0;
    const isElsewhere = state.area !== NO_AREA && state.area !== core.area;
    fade(isWanted && !isElsewhere, time);
    if (isWanted && (!isElsewhere || state.strength === 0)) look(project, core);
  };

  return {
    rest,
    draw: (frame) => {
      follow(frame);
      const mood = pickMood(frame.project, frame.core) ?? state.mood;
      if (state.strength > 0 && built.scene && mood) {
        show(built.scene, mood, frame);
        return true;
      }
      renderer.clear();
      return false;
    },
  };
};

export { createLiveScene };
