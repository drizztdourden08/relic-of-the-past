/* @layer renderer-components @kind logic */
import type { RunCardContent } from '@rotp/design';
import { runCardFacts } from '@rotp/run-record';
import type { CardSource } from '../RunCardDialog.type';
import { runCardContent } from './run-card-content';
import { seedCardContent } from './seed-card-content';
import { seedOptionFacts } from './seed-option-facts';

const cardOf = ({ run, seed, face, words, text, builds }: CardSource): RunCardContent | null => {
  if (seed === null) return run === null ? null : runCardContent(runCardFacts(run, 0), words, [], builds);
  if (run === null || face === 'seed') return seedCardContent(seed, words, text);
  return runCardContent(runCardFacts(run, 0), words, seedOptionFacts(seed.options, words, text).slice(0, 1), builds);
};

export { cardOf };
