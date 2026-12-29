/* @layer shared-hud @kind logic */
import type { PlacedNode } from '../engine/engine.type';
import type { Rect } from '../layouts/geometry.type';
import { unionOf } from '../layouts/union-of';
import { bandPlace } from './band-place';
import { moveNodes } from './move-nodes';
import type { BandPlace, HudTouchPad } from './touch-pad.type';

const drawnBox = (band: readonly PlacedNode[]): Rect | null => {
  const drawn = band.filter(({ node }) => node.kind === 'element').map(({ rect }) => rect);
  return drawn.length > 0 ? unionOf(drawn) : null;
};

const clearOfTouch = (bands: readonly (readonly PlacedNode[])[], pad: HudTouchPad): PlacedNode[] => {
  const taken: BandPlace[] = [];
  return bands.flatMap((band) => {
    const box = drawnBox(band);
    if (!box) return [...band];
    const place = bandPlace(box, pad, taken);
    taken.push(place);
    return moveNodes(band, { from: box, to: place.rect, by: place.rect.w / box.w });
  });
};

export { clearOfTouch };
