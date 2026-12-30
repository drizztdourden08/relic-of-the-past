/* @layer bridge-wasm @kind logic */
import { isLayerHidden } from '../../hd-weather/core-weather';
import type { ShadowMood } from '../../shadow-casting-types';
import { createClock } from '../day-cycle';
import { createLightMixer } from '../moving-lights';
import { createLivePlaces } from './create-live-places';
import { createLiveRoom } from './create-live-room';
import { framePlaces } from './frame-places';
import { frameState } from './frame-state';
import { isCut } from './is-cut';
import { isLit } from './is-lit';
import { FADE_PER_MS, LONGEST_STEP_MS, PLAYED_MODULES } from './live-scene.constants';
import type { LiveFrame, LiveScene, LiveState, ShadowRenderer } from './live-scene.type';
import { moodNow } from './mood-now';
import { toward } from './toward';

const createLiveScene = (renderer: ShadowRenderer): LiveScene => {
  const state: LiveState = { strength: 0, clearness: 1, mood: null, hour: 0, lastTime: 0 };
  const places = createLivePlaces(renderer);
  const mixer = createLightMixer(), clock = createClock();
  const inside = createLiveRoom(renderer, mixer);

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
    fade(isWanted && places.list().length > 0, core.isMisty && !isLayerHidden() ? project.mistStrength : 1, time);
  };

  const show = (mood: ShadowMood, frame: LiveFrame): void => {
    const { project, core, view, time } = frame;
    state.mood = mood;
    renderer.render({
      picture: view.picture, view: { width: view.width, height: view.height }, drawnBox: view.drawnBox,
      mask: core.mask, mood, time, strength: state.strength * state.clearness * project.strength,
      places: framePlaces(places.list(), frame), ...mixer.mix(frame), ...frameState(core, state.hour),
    });
  };

  const leaveOutside = (): void => {
    state.strength = 0;
    places.clear();
  };

  return {
    rest: () => {
      inside.rest();
      if (state.strength === 0 && places.list().length === 0) return;
      leaveOutside();
      renderer.clear();
    },
    draw: (frame) => {
      const { room, mainModule } = frame.core;
      state.hour = clock.tick(frame.clock, PLAYED_MODULES.has(mainModule), frame.time);
      if (room) {
        leaveOutside();
        if (inside.draw(frame, room, state.hour)) return 'room';
        renderer.clear();
        return 'none';
      }
      inside.rest();
      follow(frame);
      const mood = moodNow(frame.project, frame.core, { mode: frame.clock.mode, hour: state.hour }) ?? state.mood;
      if (state.strength > 0 && mood) {
        show(mood, frame);
        return 'outside';
      }
      renderer.clear();
      return 'none';
    },
  };
};

export { createLiveScene };
