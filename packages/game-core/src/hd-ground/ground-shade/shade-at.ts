/* @layer bridge-wasm @kind logic */
import type { ShadowCastingProject } from '../../shadow-casting-types';
import { moodAtHour, nightShare } from '../../shadow-casting/day-cycle';
import { DARK_WORLD_BIT } from '../../shadow-casting/live-scene/live-scene.constants';
import { DAY_SHADE, DEGREES, LEAST_PART, NIGHT_LOSS, NO_SHADE, PLAIN_HOUR, UNTOUCHED_AREAS } from './ground-shade.constants';
import type { GroundShade } from './ground-shade.type';

const stepOf = (part: number): number => (Math.abs(part) < LEAST_PART ? 0 : Math.sign(part));

const shadeAt = (project: ShadowCastingProject | null, area: number, hour: number | null): GroundShade => {
  if (UNTOUCHED_AREAS.has(area)) return NO_SHADE;
  const now = hour ?? PLAIN_HOUR, cycle = area & DARK_WORLD_BIT ? project?.cycles.dark : project?.cycles.light;
  const mood = project && cycle ? moodAtHour(project.moods, cycle, now) : null, strength = DAY_SHADE * (1 - NIGHT_LOSS * nightShare(now));
  if (!mood) return [-1, -1, strength];
  const way = mood.sun.direction * DEGREES;
  return [stepOf(Math.cos(way)), stepOf(Math.sin(way)), strength];
};

export { shadeAt };
