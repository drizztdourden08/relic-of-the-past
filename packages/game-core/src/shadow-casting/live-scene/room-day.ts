/* @layer bridge-wasm @kind logic */
import type { RoomSky, ShadowCastingProject } from '../../shadow-casting-types';
import { moodAtHour, nightShare } from '../day-cycle';
import { colorOf } from '../renderer/color-of';
import type { RoomDay } from '../renderer/renderer.type';
import type { DayColors } from './live-scene.type';
import { FULL_SUN, HALF_DAY, HOUR_STEPS, NO_DAY, NOON } from './live-scene.constants';
import { mixedColor } from './mixed-color';

const colorsOf = ({ tint, beam, sky, pane, soft }: RoomSky): DayColors => ({ sun: colorOf(tint, beam), sky: colorOf(tint, sky), pane, soft });

const clearDay = (sun: RoomSky, { moods, cycles }: ShadowCastingProject, hour: number): DayColors => {
  const mood = moodAtHour(moods, cycles.light, hour), colors = colorsOf(sun);
  if (!mood) return colors;
  const { color, strength } = mood.sun;
  return { ...colors, sun: colorOf(color, sun.beam * Math.min(1, strength / FULL_SUN)), pane: mixedColor(sun.pane, colorOf(color, 1), 0.5) };
};

const roomDay = (project: ShadowCastingProject, wholeHour: number, isRaining: boolean): RoomDay => {
  const { daylight } = project.rooms;
  if (!daylight) return NO_DAY;
  const hour = Math.round(wholeHour * HOUR_STEPS) / HOUR_STEPS, night = nightShare(hour);
  const day = isRaining ? colorsOf(daylight.rain) : clearDay(daylight.sun, project, hour);
  const moon = colorsOf(isRaining ? { ...daylight.moon, beam: daylight.moon.inRain } : daylight.moon);
  const lean = Math.min(1, Math.max(-1, (hour - NOON) / HALF_DAY));
  return {
    lean: night > 0.5 ? daylight.moonLean : lean * daylight.lean, steep: daylight.steep - (daylight.steep - daylight.steepLow) * Math.abs(lean) * (1 - night),
    soft: day.soft, sun: mixedColor(day.sun, moon.sun, night), sky: mixedColor(day.sky, moon.sky, night), pane: mixedColor(day.pane, moon.pane, night),
  };
};

export { roomDay };
