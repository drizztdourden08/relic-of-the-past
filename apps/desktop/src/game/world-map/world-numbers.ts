/* @layer renderer-lib @kind logic */
import { hasBeenIn } from './has-been-in';
import { otherSide } from './other-side';
import type { WorldNumbersInput, WorldPage } from './world-page.type';

const worldNumbers = ({ save, here, side, zoom, hasCursor, isBirdAsked, canCross }: WorldNumbersInput): WorldPage['numbers'] => ({
  world_ready: 1,
  map_zoom: zoom,
  world_cursor: hasCursor ? 1 : 0,
  bird_asked: isBirdAsked ? 1 : 0,
  other_world: (isBirdAsked ? canCross : side !== here || hasBeenIn(save, otherSide(here))) ? 1 : 0,
});

export { worldNumbers };
