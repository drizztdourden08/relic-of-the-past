/* @layer shared-game @kind logic */
import { AWKWARD_CHECKS, AWKWARD_HINT_COUNT } from './telepathic-hints.constants';
import type { Rng } from '../../rng';
import type { LocationKey } from '../location-key';
import type { AwkwardHint } from './telepathic-hints.type';

const awkwardHints = (rng: Rng, minigames: readonly LocationKey[]): readonly AwkwardHint[] =>
  rng.shuffle([...AWKWARD_CHECKS, ...minigames]).slice(0, AWKWARD_HINT_COUNT).map((place): AwkwardHint => {
    if (typeof place === 'string') return { kind: 'place', location: place };
    const [first, second] = place;
    return { kind: 'pair', locations: rng.int(2) === 0 ? [first, second] : [second, first] };
  });

export { awkwardHints };
