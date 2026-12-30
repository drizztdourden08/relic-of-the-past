/* @layer bridge-wasm @kind logic */
import type { LightTime, ShadowCastingProject, ShadowMood } from '../../shadow-casting-types';
import type { CoreLightFrame } from '../core-frame';
import { moodAtHour } from '../day-cycle';
import { DARK_WORLD_BIT, STORY_HOUR } from './live-scene.constants';
import { pickMood } from './pick-mood';

const moodNow = (project: ShadowCastingProject, core: CoreLightFrame, { mode, hour }: { mode: LightTime; hour: number }): ShadowMood | null => {
  const { light, dark } = project.cycles;
  const isDark = (core.area & DARK_WORLD_BIT) !== 0;
  if (mode === 'story') return (isDark ? moodAtHour(project.moods, dark, STORY_HOUR) : null) ?? pickMood(project, core);
  return pickMood(project, core, true) ?? moodAtHour(project.moods, isDark ? dark : light, hour) ?? pickMood(project, core);
};

export { moodNow };
