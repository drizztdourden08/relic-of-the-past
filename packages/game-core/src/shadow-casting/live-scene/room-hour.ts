/* @layer bridge-wasm @kind logic */
import { storyHour } from '../day-cycle';
import { DRY_STAGE, WET_NIGHT_HOUR } from './live-scene.constants';
import type { LiveFrame } from './live-scene.type';
import { pickMood } from './pick-mood';

const roomHour = ({ project, core, clock }: LiveFrame, hour: number): number => {
  if (core.stage < DRY_STAGE) return WET_NIGHT_HOUR;
  if (clock.mode !== 'story') return hour;
  return storyHour(project.cycles.light, pickMood(project, core)?.id) ?? hour;
};

export { roomHour };
