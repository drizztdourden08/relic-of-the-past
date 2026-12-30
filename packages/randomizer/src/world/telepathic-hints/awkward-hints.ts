/* @layer shared-game @kind logic */
import { AWKWARD_CHECKS, AWKWARD_HINT_COUNT } from './telepathic-hints.constants';
import type { Rng } from '../../rng';
import type { AwkwardHint, AwkwardSources } from './telepathic-hints.type';

const awkwardHints = (rng: Rng, { minigames, settled }: AwkwardSources): readonly AwkwardHint[] => {
  const places = [...AWKWARD_CHECKS, ...minigames]
    .filter((place) => (typeof place === 'string' ? !settled.has(place) : !place.some((location) => settled.has(location))));
  return rng.shuffle(places).slice(0, AWKWARD_HINT_COUNT).map((place): AwkwardHint => {
    if (typeof place === 'string') return { kind: 'place', location: place };
    const [first, second] = place;
    return { kind: 'pair', locations: rng.int(2) === 0 ? [first, second] : [second, first] };
  });
};

export { awkwardHints };
