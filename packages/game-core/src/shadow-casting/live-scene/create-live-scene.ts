/* @layer bridge-wasm @kind logic */
import { lightSwitches } from '../../light-switches';
import { isLayerHidden } from '../../hd-weather/core-weather';
import { weatherNow } from '../../hd-weather/weather-now';
import { isPreparing, joinsLands } from '../../fluid/place-tiles';
import type { LandBuilder } from '../../land-builder';
import type { CoreLightFrame, CoreRoom } from '../core-frame';
import { createBladeKeeper } from '../../sword-glow';
import { createClock, nightShare } from '../day-cycle';
import { createFireAir } from '../../real-fire';
import type { FireAir } from '../../real-fire';
import { flameClock } from '../flame-sway';
import { createLightMixer } from '../moving-lights';
import { cloudedMood } from './clouded-mood';
import { createAirDrift } from './create-air-drift';
import { createArrival } from './create-arrival';
import { createJoinedPlaces } from './create-joined-places';
import { createLivePlaces } from './create-live-places';
import { joinsRooms } from './joined-rooms';
import { createLiveRoom } from './create-live-room';
import { fadeLight } from './fade-light';
import { framePlaces } from './frame-places';
import { isLit } from './is-lit';
import { isRedScreen } from './is-red-screen';
import { isSeen } from './is-seen';
import { isSliding } from './is-sliding';
import { isStormNight } from './is-storm-night';
import { PLAYED_MODULES, WET_NIGHT_HOUR } from './live-scene.constants';
import type { LitWhere, LiveAsk, LiveFrame, LiveScene, LiveState, ShadowRenderer } from './live-scene.type';
import { moodNow } from './mood-now';
import { outsideFrame } from './outside-frame';
import { roomHour } from './room-hour';
import { shownHour } from './shown-hour';

const createLiveScene = (renderer: ShadowRenderer, builder: LandBuilder): LiveScene => {
  const state: LiveState = { strength: 0, clearness: 1, mood: null, hour: 0, shownHour: null, lastTime: 0 };
  const places = createLivePlaces(renderer, builder), joined = createJoinedPlaces(renderer, builder), isJoined = ({ mainModule }: CoreLightFrame): boolean => joinsLands(mainModule, joined.isThere());
  const mixer = createLightMixer(), clock = createClock(), airNow = createFireAir(), driftAt = createAirDrift();
  const inside = createLiveRoom(renderer, { mixer, arrival: createArrival() }), blades = createBladeKeeper();

  const leaveOutside = (): void => {
    state.strength = 0;
    places.clear();
    joined.clear();
  };

  const follow = ({ project, core, view, time }: LiveFrame): void => {
    const isWanted = isPreparing() || (weatherNow.at(time).grove === 0 && isSeen(core));
    const isFluid = isJoined(core), other = isFluid ? places : joined;
    other.clear();
    if (isWanted && isFluid) joined.follow(project, core, view, time);
    if (isWanted && !isFluid) places.follow(project, core, time);
    if (isFluid ? !joined.isThere() : !places.isThere() && !isSliding(core)) leaveOutside();
    const clearness = core.isMisty && !isLayerHidden() ? project.mistStrength : 1;
    fadeLight(state, isWanted && isLit(project, core) && (isFluid ? joined.isThere() : places.list().length > 0), { clearness, isDark: core.isDark || isRedScreen(core), time });
  };

  const airOf = ({ view: { left, top, width, height }, time }: LiveFrame): FireAir => airNow({ time, middle: [left + width / 2, top + height / 2] });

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
      joined.drop();
      if (state.strength === 0 && places.list().length === 0) return;
      leaveOutside();
      renderer.clear();
    },
    draw: (ask) => {
      const { room, mainModule } = ask.core, frame: LiveFrame = { ...ask, flame: flameClock.tick(ask.flame, ask.time), blade: bladeNow(ask) };
      const hour = clock.tick(frame.clock, PLAYED_MODULES.has(mainModule), frame.time), isStorm = isStormNight(frame.project, frame.core);
      state.hour = isStorm ? WET_NIGHT_HOUR : hour;
      state.shownHour = shownHour(frame, { hour: state.hour, isStorm });
      if (room) return drawInside(frame, room);
      if (joinsRooms()) inside.leave();
      else inside.rest();
      follow(frame);
      const mood = moodNow(frame.project, frame.core, { mode: frame.clock.mode, hour: state.hour }) ?? state.mood;
      if (state.strength > 0 && mood) {
        state.mood = mood;
        const night = nightShare(state.shownHour ?? state.hour), clouded = cloudedMood(mood, weatherNow.at(frame.time).gloom);
        renderer.render(outsideFrame(frame, clouded, { state, air: airOf(frame), places: isJoined(frame.core) ? joined.frame(frame) : framePlaces(places.list(), frame), mixed: mixer.mix({ ...frame, night }), drift: driftAt(frame) }));
        return 'outside';
      }
      renderer.clear();
      return 'none';
    },
  };
};

export { createLiveScene };
