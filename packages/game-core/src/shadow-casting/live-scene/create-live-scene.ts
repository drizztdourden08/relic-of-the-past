/* @layer bridge-wasm @kind logic */
import { isLayerHidden } from '../../hd-weather/core-weather';
import { weatherNow } from '../../hd-weather/weather-now';
import { createClock, storyHour } from '../day-cycle';
import { createLightMixer } from '../moving-lights';
import { createArrival } from './create-arrival';
import { createLivePlaces } from './create-live-places';
import { createLiveRoom } from './create-live-room';
import { fadeLight } from './fade-light';
import { isCut } from './is-cut';
import { isLit } from './is-lit';
import { PLAYED_MODULES } from './live-scene.constants';
import type { LiveFrame, LiveScene, LiveState, ShadowRenderer } from './live-scene.type';
import { moodNow } from './mood-now';
import { pickMood } from './pick-mood';
import { outsideFrame } from './outside-frame';
import { roomHour } from './room-hour';

const createLiveScene = (renderer: ShadowRenderer): LiveScene => {
  const state: LiveState = { strength: 0, clearness: 1, mood: null, hour: 0, shownHour: null, lastTime: 0 };
  const places = createLivePlaces(renderer);
  const mixer = createLightMixer(), clock = createClock();
  const arrival = createArrival(), inside = createLiveRoom(renderer, { mixer, arrival });

  const follow = (frame: LiveFrame): boolean => {
    const { project, core, time } = frame, isWanted = weatherNow.at(time).grove === 0 && isLit(project, core);
    if (isCut(places.area(), core)) {
      arrival.start();
      state.strength = 0;
      places.clear();
    }
    if (isWanted) places.follow(project, core, { time, isHurry: arrival.isComing() });
    const step = arrival.step(core, !isWanted || places.area() === core.area, time);
    if (step === 'covers') {
      renderer.cover(frame.view, core.mask);
      return false;
    }
    fadeLight(state, isWanted && places.list().length > 0, { clearness: core.isMisty && !isLayerHidden() ? project.mistStrength : 1, time });
    if (step === 'opens' && isWanted) state.strength = 1;
    return true;
  };

  const leaveOutside = (): void => {
    state.strength = 0;
    places.clear();
  };

  return {
    hour: () => state.shownHour,
    rest: () => {
      inside.rest();
      if (state.strength === 0 && places.list().length === 0) return;
      leaveOutside();
      renderer.clear();
    },
    draw: (frame) => {
      const { room, mainModule } = frame.core;
      state.hour = clock.tick(frame.clock, PLAYED_MODULES.has(mainModule), frame.time);
      const { cycles } = frame.project;
      state.shownHour = frame.clock.mode === 'story' ? storyHour(cycles.light, pickMood(frame.project, frame.core)?.id) : state.hour;
      if (room) {
        leaveOutside();
        if (inside.draw(frame, room, roomHour(frame, state.hour))) return 'room';
        renderer.clear();
        return 'none';
      }
      inside.rest();
      if (!follow(frame)) return 'outside';
      const mood = moodNow(frame.project, frame.core, { mode: frame.clock.mode, hour: state.hour }) ?? state.mood;
      if (state.strength > 0 && mood) {
        state.mood = mood;
        renderer.render(outsideFrame(frame, mood, { state, places: places.list(), mixed: mixer.mix(frame) }));
        return 'outside';
      }
      renderer.clear();
      return 'none';
    },
  };
};

export { createLiveScene };
