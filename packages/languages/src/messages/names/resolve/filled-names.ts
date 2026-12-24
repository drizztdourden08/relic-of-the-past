/* @layer shared-game @kind logic */
import { filledValue } from './filled-value';
import type { NameTexts } from './name-texts.type';

const filledNames = <T extends NameTexts>(names: Record<string, T>): Record<string, T> => {
  const filled = Object.entries(names).flatMap(([key, stored]): [string, T][] => {
    const value = filledValue(stored);
    return value === null ? [] : [[key, value]];
  });
  return Object.fromEntries(filled);
};

export { filledNames };
