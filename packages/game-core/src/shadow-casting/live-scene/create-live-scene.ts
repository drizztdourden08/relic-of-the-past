/* @layer bridge-wasm @kind logic */
import { lightSwitches } from '../../light-switches';
import { weatherNow } from '../../hd-weather/weather-now';
import type { CoreRoom } from '../core-frame';
import { createClock, nightShare, storyHour } from '../day-cycle';
import { createLightMixer } from '../moving-lights';
import { cloudedMood } from './clouded-mood';
import { createArrival } from './create-arrival';
import { createLivePlaces } from './create-live-places';
import { createLiveRoom } from './create-live-room';
import { followOutside } from './follow-outside';
import { PLAYED_MODULES } from './live-scene.constants';
import type { LitWhere, LiveFrame, LiveScene, LiveState, ShadowRenderer } from './live-scene.type';
import { moodNow } from './mood-now';
import { pickMood } from './pick-mood';
import { outsideFrame } from './outside-frame';
import { roomHour } from './room-hour';

const createLiveScene = (renderer: ShadowRenderer): LiveScene => {
  const state: LiveState = { strength: 0, clearness: 1, mood: null, hour: 0, shownHour: null, lastTime: 0 };
  const places = createLivePlaces(renderer);
  const mixer = createLightMixer(), clock = createClock();
  const arrival = createArrival(), inside = createLiveRoom(renderer, { mixer, arrival });

  const leaveOutside = (): void => {
    state.strength = 0;
    places.clear();
  };

  const drawInside = (frame: LiveFrame, room: CoreRoom): LitWhere => {
    leaveOutside();
    if (!lightSwitches.roomLight) inside.rest();
    else if (inside.draw(frame, room, roomHour(frame, state.hour))) return 'room';
    renderer.clear();
    return 'none';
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
      if (room) return drawInside(frame, room);
      inside.rest();
      if (!followOutside({ renderer, arrival, places, state }, frame)) return 'outside';
      const mood = moodNow(frame.project, frame.core, { mode: frame.clock.mode, hour: state.hour }) ?? state.mood;
      if (state.strength > 0 && mood) {
        state.mood = mood;
        const night = nightShare(state.shownHour ?? state.hour), clouded = cloudedMood(mood, weatherNow.at(frame.time).gloom);
        renderer.render(outsideFrame(frame, clouded, { state, places: places.list(), mixed: mixer.mix({ ...frame, night }) }));
        return 'outside';
      }
      renderer.clear();
      return 'none';
    },
  };
};

export { createLiveScene };
