/* @layer shared-game @kind logic */
import { archeryGoalOf } from '../archery/archery-goal-of';
import type { ArcherySetting } from '../blocks/block-fields.type';
import { MOST_GOALS } from '../minigame-games.constants';
import type { ArcherySettings } from './minigame-settings.type';

const archerySettingsOf = (values: ArcherySetting): ArcherySettings | undefined => {
  const { way, goals, shots, good, bad, speed, pay1, pay2, pay3, pay4, pay5 } = values;
  if (way === 'original') return undefined;
  return { goals: goals.slice(0, MOST_GOALS).map(archeryGoalOf), shots, good, bad, speed, pays: [pay1, pay2, pay3, pay4, pay5] };
};

export { archerySettingsOf };
