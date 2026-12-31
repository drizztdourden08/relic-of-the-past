/* @layer bridge-wasm @kind logic */
import { storyHour } from '../day-cycle';
import { DRY_STAGE } from './live-scene.constants';
import type { LiveFrame } from './live-scene.type';
import { pickMood } from './pick-mood';

const roomHour = ({ project, core, clock }: LiveFrame, hour: number): number => {
  if (clock.mode !== 'story' || core.stage < DRY_STAGE) return hour;
  return storyHour(project.cycles.light, pickMood(project, core)?.id) ?? hour;
};

export { roomHour };
