/* @layer shared-game @kind logic */
import { isHintedItem } from './is-hinted-item';
import type { Rng } from '../../rng';
import type { ItemKey } from '../item-ids';
import type { LocationKey } from '../location-key';
import type { HintContent, HintSources } from './telepathic-hints.type';

const itemHints = (rng: Rng, count: number, { fillWorld, locations }: HintSources): readonly HintContent[] => {
  const { lockedVanilla } = fillWorld;
  const isHinted = isHintedItem(fillWorld);
  const holders = (Object.entries(locations) as [LocationKey, ItemKey][])
    .filter(([, item]) => isHinted(item))
    .map(([location]) => location);
  const shuffled = rng.shuffle(holders);
  const free = shuffled.filter((location) => !lockedVanilla.has(location));
  const locked = shuffled.filter((location) => lockedVanilla.has(location));
  return [...free, ...locked].slice(0, count).map((location) => ({ kind: 'item', location }));
};

export { itemHints };
