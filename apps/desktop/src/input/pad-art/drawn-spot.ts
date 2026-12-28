/* @layer renderer-lib @kind logic */
import { DRAWN_ROOM, SHOULDER_ABOVE } from './drawn-spot.constants';
import type { PadLook, PadPart, PadSpot } from './pad-art.type';
import { PAD_SHAPES } from './pad-shapes.constants';
import { spotOf } from './spot-of';

const drawnSpot = (part: Pick<PadPart, 'anchor' | 'nudge' | 'scale'>, look: PadLook): PadSpot | null => {
  const spot = spotOf({ part, shape: PAD_SHAPES[look] });
  const room = DRAWN_ROOM[part.anchor];
  if (!spot || !room) return spot;
  const above = part.anchor.startsWith('shoulder') ? SHOULDER_ABOVE[look] ?? 0 : 0;
  return { x: spot.x, y: spot.y + room.y + above, r: spot.r * room.r };
};

export { drawnSpot };
