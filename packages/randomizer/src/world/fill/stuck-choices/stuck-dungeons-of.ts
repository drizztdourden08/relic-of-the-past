/* @layer shared-game @kind logic */
import { PRIZE_SETTING_PLACES, PRIZE_PLACES, prizePlanOf } from '../../dungeon-prizes';
import { optionText } from '../../options/option-text';
import { stuckPlacesOf } from './stuck-places-of';
import type { GenerateRequest } from '../fill.type';

const stuckDungeonsOf = (request: GenerateRequest): string => {
  const stuck = new Set(stuckPlacesOf(request));
  if (stuck.size === 0) return '';
  const { fixed } = prizePlanOf(request.snapshot.values);
  const places = PRIZE_PLACES.filter(({ slot }) => stuck.has(slot));
  const settled = places.filter(({ slot }) => fixed.has(slot));
  const ids = new Set((settled.length > 0 ? settled : places).map(({ id }) => id));
  return PRIZE_SETTING_PLACES.filter(({ id }) => ids.has(id)).map(({ label }) => optionText(label)).join(', ');
};

export { stuckDungeonsOf };
