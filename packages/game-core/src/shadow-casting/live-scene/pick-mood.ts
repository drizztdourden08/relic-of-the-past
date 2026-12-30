/* @layer bridge-wasm @kind logic */
import type { Story } from './live-scene.type';
import type { MoodRule, ShadowCastingProject, ShadowMood } from '../../shadow-casting-types';

const fits = ({ stages, isRaining, hasPendant }: MoodRule, story: Story): boolean =>
  (isRaining === null || isRaining === story.isRaining)
  && (hasPendant === null || hasPendant === story.hasPendant)
  && (stages.length === 0 || stages.includes(story.stage));

const pickMood = ({ moods, rules }: ShadowCastingProject, story: Story, isKept = false): ShadowMood | null => {
  const rule = rules.find((candidate) => fits(candidate, story) && (!isKept || candidate.keepsLight));
  if (isKept && !rule) return null;
  return moods.find(({ id }) => id === rule?.mood) ?? moods[0] ?? null;
};

export { pickMood };
