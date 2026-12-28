/* @layer renderer-lib @kind logic */
import { ARM_RATIO, ARMS, STICK_ANCHORS } from './drawn-spot.constants';
import { drawnSpot } from './drawn-spot';
import type { PadLook, PadSpot } from './pad-art.type';
import { PAD_SHAPES } from './pad-shapes.constants';
import { PART_DEFS } from './part-defs.constants';

const positionSpot = (position: string, look: PadLook): PadSpot | null => {
  const arm = ARMS[position];
  const anchor = arm ? 'dpad.up' : STICK_ANCHORS[position] ?? PART_DEFS.find((def) => def.position === position)?.anchor;
  if (!anchor) return null;
  const spot = drawnSpot({ anchor, ...PAD_SHAPES[look].tweaks?.[anchor] }, look);
  if (!spot || !arm) return spot;
  const reach = spot.r * ARM_RATIO.reach;
  return { x: spot.x + arm.x * reach, y: spot.y + arm.y * reach, r: spot.r * ARM_RATIO.size };
};

export { positionSpot };
