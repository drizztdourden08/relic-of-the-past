/* @layer renderer-lib @kind logic */
import { hasBeenIn } from './has-been-in';
import { otherSide } from './other-side';
import type { WorldNumbersInput, WorldPage } from './world-page.type';

const worldNumbers = ({ save, here, side, zoom, hasCursor, isByNumber, landings }: WorldNumbersInput): WorldPage['numbers'] => ({
  world_ready: 1,
  map_zoom: zoom,
  world_cursor: hasCursor ? 1 : 0,
  bird_asked: landings ? 1 : 0,
  bird_by_number: isByNumber ? 1 : 0,
  other_world: (landings ? landings[otherSide(side)].length > 0 : side !== here || hasBeenIn(save, otherSide(here))) ? 1 : 0,
});

export { worldNumbers };
