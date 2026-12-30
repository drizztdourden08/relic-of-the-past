/* @layer bridge-wasm @kind logic */
import type { ShadowCastingProject, ShadowMood } from '../../shadow-casting-types';
import { moodAtHour, nightShare } from '../day-cycle';
import { colorOf } from '../renderer/color-of';
import type { LightColor, RoomDay } from '../renderer/renderer.type';
import { GREY_DAY, HALF_DAY, HOUR_STEPS, MOON_IN_ROOMS, NOON, ROOM_SUN } from './live-scene.constants';
import { mixedColor } from './mixed-color';

type DayColors = Pick<RoomDay, 'sun' | 'sky' | 'pane' | 'soft'>;

const clearDay = (mood: ShadowMood | null): DayColors => {
  const { color, strength } = mood?.sun ?? { color: ROOM_SUN.color, strength: ROOM_SUN.full };
  return {
    sun: colorOf(color, ROOM_SUN.strength * Math.min(1, strength / ROOM_SUN.full)), sky: colorOf(ROOM_SUN.sky, ROOM_SUN.skyStrength),
    pane: mixedColor(ROOM_SUN.pane, colorOf(color, 1), 0.5), soft: ROOM_SUN.soft,
  };
};

const greyDay = (): DayColors => ({ sun: colorOf(GREY_DAY.color, GREY_DAY.beam), sky: colorOf(GREY_DAY.color, GREY_DAY.sky), pane: GREY_DAY.pane, soft: GREY_DAY.soft });

const roomDay = ({ moods, cycles }: ShadowCastingProject, wholeHour: number, isRaining: boolean): RoomDay => {
  const hour = Math.round(wholeHour * HOUR_STEPS) / HOUR_STEPS, night = nightShare(hour);
  const { sun, sky, pane, soft } = isRaining ? greyDay() : clearDay(moodAtHour(moods, cycles.light, hour));
  const lean = Math.min(1, Math.max(-1, (hour - NOON) / HALF_DAY));
  const moon = (strength: number): LightColor => colorOf(MOON_IN_ROOMS.color, strength);
  return {
    lean: night > 0.5 ? MOON_IN_ROOMS.lean : lean * ROOM_SUN.lean, steep: ROOM_SUN.steep - (ROOM_SUN.steep - ROOM_SUN.low) * Math.abs(lean) * (1 - night), soft,
    sun: mixedColor(sun, moon(isRaining ? MOON_IN_ROOMS.wet : MOON_IN_ROOMS.strength), night), sky: mixedColor(sky, moon(MOON_IN_ROOMS.sky), night),
    pane: mixedColor(pane, MOON_IN_ROOMS.pane, night),
  };
};

export { roomDay };
