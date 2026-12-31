/* @layer bridge-wasm @kind logic */
import { lightSwitches } from '../../light-switches';
import type { LightTime, ShadowCastingProject, ShadowMood } from '../../shadow-casting-types';
import type { CoreLightFrame } from '../core-frame';
import { moodAtHour } from '../day-cycle';
import { DARK_WORLD_BIT, STORY_HOUR } from './live-scene.constants';
import { liftInRain } from './lift-in-rain';
import { pickMood } from './pick-mood';

const moodNow = (project: ShadowCastingProject, core: CoreLightFrame, { mode, hour }: { mode: LightTime; hour: number }): ShadowMood | null => {
  const { light, dark } = project.cycles;
  const isDark = lightSwitches.darkWorldColors && (core.area & DARK_WORLD_BIT) !== 0;
  if (isDark) {
    const now = mode === 'story' ? STORY_HOUR : hour, mood = moodAtHour(project.moods, dark, now) ?? pickMood(project, core);
    return mood && core.isRaining ? liftInRain(mood, now) : mood;
  }
  if (mode === 'story') return pickMood(project, core);
  return pickMood(project, core, true) ?? moodAtHour(project.moods, light, hour) ?? pickMood(project, core);
};

export { moodNow };
