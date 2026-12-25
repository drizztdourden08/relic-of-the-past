/* @layer shared-game @kind logic */
import { AWKWARD_CHECKS, AWKWARD_HINT_COUNT } from './telepathic-hints.constants';
import type { Rng } from '../../rng';
import type { HintContent } from './telepathic-hints.type';

const awkwardHints = (rng: Rng): readonly HintContent[] =>
  rng.shuffle([...AWKWARD_CHECKS]).slice(0, AWKWARD_HINT_COUNT).map((place): HintContent => {
    if (typeof place === 'string') return { kind: 'place', location: place };
    const [first, second] = place;
    return { kind: 'pair', locations: rng.int(2) === 0 ? [first, second] : [second, first] };
  });

export { awkwardHints };
