/* @layer renderer-components @kind logic */
import type { ShadowCastingProject, ShadowMood } from '@rotp/game-core';

const changeMood = (project: ShadowCastingProject, id: string, change: (mood: ShadowMood) => ShadowMood): ShadowCastingProject =>
  ({ ...project, moods: project.moods.map((mood) => (mood.id === id ? change(mood) : mood)) });

export { changeMood };
