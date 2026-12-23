/* @layer shared-game @kind logic */
import type { RefCasing } from '../../types';
import { applyCasing } from '../resolve/apply-casing';

const casingOf = (found: string, phrase: string): RefCasing | undefined => {
  if (found === phrase) return undefined;
  if (found === applyCasing(phrase, 'title')) return 'title';
  return found === applyCasing(phrase, 'upper') ? 'upper' : undefined;
};

export { casingOf };
