/* @layer shared-game @kind logic */
import { PRIZE_SETTING_PLACES, PRIZE_PLACES } from '../../dungeon-prizes';
import { optionText } from '../../options/option-text';
import { stuckPlacesOf } from './stuck-places-of';
import type { GenerateRequest } from '../fill.type';

const stuckDungeonsOf = (request: GenerateRequest): string => {
  const stuck = new Set(stuckPlacesOf(request));
  const ids = new Set(PRIZE_PLACES.filter(({ slot }) => stuck.has(slot)).map(({ id }) => id));
  return PRIZE_SETTING_PLACES.filter(({ id }) => ids.has(id)).map(({ label }) => optionText(label)).join(', ');
};

export { stuckDungeonsOf };
