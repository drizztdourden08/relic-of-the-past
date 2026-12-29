/* @layer bridge-wasm @kind logic */
import type { ShadowMood } from '../../shadow-casting-types';
import { standingCasts } from '../core-frame';
import { areaHome } from './area-home';
import { createLivePlaces } from './create-live-places';
import { isCut } from './is-cut';
import { isLit } from './is-lit';
import { FADE_PER_MS, LONGEST_STEP_MS } from './live-scene.constants';
import type { LiveFrame, LiveScene, LiveState, ShadowRenderer } from './live-scene.type';
import { pickMood } from './pick-mood';

const toward = (value: number, goal: number, step: number): number => (value < goal ? Math.min(goal, value + step) : Math.max(goal, value - step));

const createLiveScene = (renderer: ShadowRenderer): LiveScene => {
  const state: LiveState = { strength: 0, clearness: 1, mood: null, lastTime: 0 };
  const places = createLivePlaces(renderer);

  const fade = (isWanted: boolean, clearness: number, time: number): void => {
    const step = Math.min(LONGEST_STEP_MS, time - state.lastTime) * FADE_PER_MS;
    state.lastTime = time;
    state.clearness = state.strength === 0 ? clearness : toward(state.clearness, clearness, step);
    state.strength = toward(state.strength, isWanted ? 1 : 0, step);
  };

  const follow = ({ project, core, time }: LiveFrame): void => {
    const isWanted = isLit(project, core);
    if (isCut(places.area(), core)) {
      state.strength = 0;
      places.clear();
    }
    if (isWanted) places.follow(project, core);
    fade(isWanted && places.list().length > 0, core.isMisty ? project.mistStrength : 1, time);
  };

  const show = (mood: ShadowMood, { project, core, view, time }: LiveFrame): void => {
    state.mood = mood;
    renderer.render({
      picture: view.picture, view: { width: view.width, height: view.height }, drawnBox: view.drawnBox,
      mask: core.mask, mood, time, strength: state.strength * state.clearness * project.strength,
      places: places.list().map(({ area, scene }) => {
        const home = areaHome(area);
        const corner = { left: view.left - home[0], top: view.top - home[1] };
        return { ...corner, home, casts: standingCasts(core.casts, corner, scene) };
      }),
    });
  };

  return {
    rest: () => {
      if (state.strength === 0 && places.list().length === 0) return;
      state.strength = 0;
      places.clear();
      renderer.clear();
    },
    draw: (frame) => {
      follow(frame);
      const mood = pickMood(frame.project, frame.core) ?? state.mood;
      if (state.strength > 0 && mood) {
        show(mood, frame);
        return true;
      }
      renderer.clear();
      return false;
    },
  };
};

export { createLiveScene };
