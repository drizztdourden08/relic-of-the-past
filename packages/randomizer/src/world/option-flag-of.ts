/* @layer shared-game @kind logic */
import type { PartialOptionValues } from './options.type';

const optionFlagOf = (values: PartialOptionValues, key: string, fallback: boolean): boolean => {
  const value = values[key];
  return typeof value === 'boolean' ? value : fallback;
};

export { optionFlagOf };
