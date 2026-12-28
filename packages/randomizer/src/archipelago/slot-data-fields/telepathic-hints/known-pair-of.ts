/* @layer shared-game @kind logic */
import { HINT_PAIRS } from '../../../world/telepathic-hints';
import type { HintPair } from '../../../world/telepathic-hints';

const knownPairOf = (raw: unknown): HintPair | undefined => {
  if (!Array.isArray(raw) || raw.length !== 2) return undefined;
  const [first, second] = raw as readonly unknown[];
  for (const [a, b] of HINT_PAIRS) {
    if (first === a && second === b) return [a, b];
    if (first === b && second === a) return [b, a];
  }
  return undefined;
};

export { knownPairOf };
