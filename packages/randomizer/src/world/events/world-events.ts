/* @layer shared-game @kind logic */
import { STORY_EVENT } from './story-events.constants';
import { ITEM } from '../item-ids';
import { EVENTS_BY_REGION } from './world-events.constants';
import type { RegionId } from '@rotp/game-data';
import type { WorldEvent } from '../region.type';
import type { WorldOptions } from '../world.type';

// The weathervane only opens to the plain flute, so a seed without that step has no such event.
const isVaneShut = ({ progressiveTiers, startGear }: WorldOptions): boolean =>
  progressiveTiers?.ocarina[0] === false && startGear?.items.includes(ITEM.flute) !== true;

const worldEventsOf = (region: RegionId, options: WorldOptions): WorldEvent[] =>
  (EVENTS_BY_REGION.get(region) ?? []).filter(({ key }) => key !== STORY_EVENT.weathervaneOpened || !isVaneShut(options));

export { worldEventsOf };
