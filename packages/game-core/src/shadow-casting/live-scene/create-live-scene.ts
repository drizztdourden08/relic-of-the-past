/* @layer bridge-wasm @kind logic */
import { lightSwitches } from '../../light-switches';
import { isLayerHidden } from '../../hd-weather/core-weather';
import { weatherNow } from '../../hd-weather/weather-now';
import type { LandBuilder } from '../../land-builder';
import type { CoreRoom } from '../core-frame';
import { createBladeKeeper } from '../../sword-glow';
import { createClock, nightShare, storyHour } from '../day-cycle';
import { createFireAir } from '../../real-fire';
import type { FireAir } from '../../real-fire';
import { flameClock } from '../flame-sway';
import { createLightMixer } from '../moving-lights';
import { cloudedMood } from './clouded-mood';
import { createArrival } from './create-arrival';
import { createLivePlaces } from './create-live-places';
import { createLiveRoom } from './create-live-room';
import { fadeLight } from './fade-light';
import { isLit } from './is-lit';
import { isSeen } from './is-seen';
import { isSliding } from './is-sliding';
import { PLAYED_MODULES } from './live-scene.constants';
import type { LitWhere, LiveAsk, LiveFrame, LiveScene, LiveState, ShadowRenderer } from './live-scene.type';
import { moodNow } from './mood-now';
import { pickMood } from './pick-mood';
import { outsideFrame } from './outside-frame';
import { roomHour } from './room-hour';

const createLiveScene = (renderer: ShadowRenderer, builder: LandBuilder): LiveScene => {
  const state: LiveState = { strength: 0, clearness: 1, mood: null, hour: 0, shownHour: null, lastTime: 0 };
  const places = createLivePlaces(renderer, builder);
  const mixer = createLightMixer(), clock = createClock(), airNow = createFireAir();
  const inside = createLiveRoom(renderer, { mixer, arrival: createArrival() }), blades = createBladeKeeper();

  const follow = ({ project, core, time }: LiveFrame): void => {
    const isWanted = weatherNow.at(time).grove === 0 && isSeen(core);
    if (isWanted) places.follow(project, core, time);
    if (!places.isThere() && !isSliding(core)) {
      state.strength = 0;
      places.clear();
    }
    const clearness = core.isMisty && !isLayerHidden() ? project.mistStrength : 1;
    fadeLight(state, isWanted && isLit(project, core) && places.list().length > 0, { clearness, isDark: core.isDark, time });
  };

  const leaveOutside = (): void => {
    state.strength = 0;
    places.clear();
  };

  const airOf = ({ core: { mainModule }, view: { left, top, width, height }, time }: LiveFrame): FireAir =>
    airNow({ time, mainModule, middle: [left + width / 2, top + height / 2] });

  const bladeNow = ({ sword, core, view, time }: LiveAsk): LiveFrame['blade'] => {
    if (sword && lightSwitches.swordGlow) return blades.follow({ core, colors: sword.colors, world: [view.left, view.top], time, night: nightShare(state.shownHour ?? state.hour), wish: sword.wish });
    blades.clear();
    return null;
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
    draw: (ask) => {
      const { room, mainModule } = ask.core, frame: LiveFrame = { ...ask, flame: flameClock.tick(ask.flame, ask.time), blade: bladeNow(ask) };
      state.hour = clock.tick(frame.clock, PLAYED_MODULES.has(mainModule), frame.time);
      const { cycles } = frame.project;
      state.shownHour = frame.clock.mode === 'story' ? storyHour(cycles.light, pickMood(frame.project, frame.core)?.id) : state.hour;
      if (room) return drawInside(frame, room);
      inside.rest();
      follow(frame);
      const mood = moodNow(frame.project, frame.core, { mode: frame.clock.mode, hour: state.hour }) ?? state.mood;
      if (state.strength > 0 && mood) {
        state.mood = mood;
        const night = nightShare(state.shownHour ?? state.hour), clouded = cloudedMood(mood, weatherNow.at(frame.time).gloom);
        renderer.render(outsideFrame(frame, clouded, { state, air: airOf(frame), places: places.list(), mixed: mixer.mix({ ...frame, night }) }));
        return 'outside';
      }
      renderer.clear();
      return 'none';
    },
  };
};

export { createLiveScene };
