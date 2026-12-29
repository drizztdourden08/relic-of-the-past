/* @layer package @kind logic */
import type { Refuse } from '../refusal.type';

const choiceAt = <T extends string>(value: unknown, field: string, choices: readonly T[], refuse: Refuse): T | null => {
  const choice = choices.find((one) => one === value);
  if (choice !== undefined) return choice;
  refuse(field, value === undefined ? 'missing' : 'not-a-choice');
  return null;
};

export { choiceAt };
