/* @layer shared-game @kind logic */
import type { RegionId } from '@rotp/game-data';
import { regionNameText } from '../display-names/region-name-text';
import { TRICK_PASSAGES } from './trick-passages.constants';
import { TRICK_WAY_PLACES } from './trick-way-places.constants';
import type { LogicTrickId } from './trick-logic.type';

const trickPlacesLine = (trick: LogicTrickId): string => {
  const places = new Set<RegionId>([
    ...TRICK_PASSAGES.filter((row) => row.trick === trick).map(({ to }) => to),
    ...TRICK_WAY_PLACES[trick] ?? [],
  ]);
  return [...places].map(regionNameText).join(', ');
};

export { trickPlacesLine };
