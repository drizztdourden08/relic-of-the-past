/* @layer bridge-wasm @kind logic */
import { storyHour } from '../day-cycle';
import { hasDarkLight } from './has-dark-light';
import { NO_AREA, STORY_HOUR } from './live-scene.constants';
import type { LiveFrame } from './live-scene.type';
import { pickMood } from './pick-mood';

const shownHour = ({ project, core, clock: { mode } }: LiveFrame, { hour, isStorm }: { hour: number; isStorm: boolean }): number | null => {
  if (mode !== 'story' || isStorm) return hour;
  return !core.room && core.area !== NO_AREA && hasDarkLight(core) ? STORY_HOUR : storyHour(project.cycles.light, pickMood(project, core)?.id);
};

export { shownHour };
