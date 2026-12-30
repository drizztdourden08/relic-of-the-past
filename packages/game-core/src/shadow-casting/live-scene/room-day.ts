/* @layer bridge-wasm @kind logic */
import type { RoomDaylight, ShadowCastingProject, ShadowMood } from '../../shadow-casting-types';
import { moodAtHour, nightShare, skyWay } from '../day-cycle';
import { colorOf } from '../renderer/color-of';
import type { LightColor, RoomDay } from '../renderer/renderer.type';
import { skyLight } from '../renderer/sky-light';
import { FULL_MOON, FULL_SUN, HOUR_STEPS, NO_DAY, NO_SUN, PANE_TINT, SKY_TINT, WET_MOON, WHITE_LIGHT } from './live-scene.constants';
import { mixedColor } from './mixed-color';
import { overcastDay } from './overcast-day';

const brightened = (color: LightColor, strength: number): LightColor => {
  const scale = strength / Math.max(0.01, ...color);
  return [color[0] * scale, color[1] * scale, color[2] * scale];
};

const beamOf = ({ sun, moon }: RoomDaylight, { color, strength }: ShadowMood['sun'], hour: number): LightColor =>
  colorOf(color, skyWay(hour).isDay ? sun.beam * Math.min(1, strength / FULL_SUN) : moon.beam * Math.min(1, strength / FULL_MOON));

const clearDay = (daylight: RoomDaylight, { sun, colors }: ShadowMood, hour: number): RoomDay => {
  const { flat: [x, y, rise] } = skyLight(sun), night = nightShare(hour), sunColor = colorOf(sun.color, 1);
  const byDay = mixedColor(WHITE_LIGHT, sunColor, PANE_TINT), skyColor = mixedColor(colorOf(colors.shade, 1), sunColor, SKY_TINT);
  return {
    way: [-x, -y], rise: rise * daylight.rise, soft: daylight.sun.soft, sun: beamOf(daylight, sun, hour),
    sky: brightened(skyColor, daylight.sun.sky * (1 - night) + daylight.moon.sky * night), pane: mixedColor(byDay, daylight.moon.pane, night),
    door: brightened(mixedColor(skyColor, sunColor, 0.5), daylight.sun.door * (1 - night) + daylight.moon.door * night),
  };
};

const greyDay = ({ rain, moon }: RoomDaylight, hour: number): RoomDay => {
  const night = nightShare(hour);
  return { ...NO_DAY, sun: NO_SUN, sky: mixedColor(colorOf(rain.tint, rain.sky), colorOf(moon.tint, moon.sky), night), pane: mixedColor(rain.pane, moon.pane, night), door: mixedColor(colorOf(rain.tint, rain.door), colorOf(moon.tint, moon.door * WET_MOON), night) };
};

const roomDay = ({ moods, cycles, rooms: { daylight } }: ShadowCastingProject, wholeHour: number, { isRaining, gloom }: { isRaining: boolean; gloom: number }): RoomDay => {
  if (!daylight) return NO_DAY;
  const hour = Math.round(wholeHour * HOUR_STEPS) / HOUR_STEPS, mood = moodAtHour(moods, cycles.light, hour);
  const grey = greyDay(daylight, hour);
  return isRaining || !mood ? grey : overcastDay(clearDay(daylight, mood, hour), grey, gloom);
};

export { roomDay };
