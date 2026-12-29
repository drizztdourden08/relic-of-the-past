/* @layer bridge-wasm @kind logic */
import type { MoodRule, ShadowCastingProject, ShadowMood } from '../../shadow-casting-types';

type Story = Record<'isRaining' | 'hasPendant', boolean> & { stage: number };

const fits = ({ stages, isRaining, hasPendant }: MoodRule, story: Story): boolean =>
  (isRaining === null || isRaining === story.isRaining)
  && (hasPendant === null || hasPendant === story.hasPendant)
  && (stages.length === 0 || stages.includes(story.stage));

const pickMood = ({ moods, rules }: ShadowCastingProject, story: Story): ShadowMood | null => {
  const rule = rules.find((candidate) => fits(candidate, story));
  return moods.find(({ id }) => id === rule?.mood) ?? moods[0] ?? null;
};

export { pickMood };
