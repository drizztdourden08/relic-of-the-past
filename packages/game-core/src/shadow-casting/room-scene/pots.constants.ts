/* @layer bridge-wasm @kind constants */
import type { PotKind } from './pots.type';

const POT_PX = 16;
const TURNED = 0x4000;
const GROUND_PART = 0;
const PLATE_PART = 1;
const POT_PART = 2;
const POT_KINDS: ReadonlyMap<number, PotKind> = new Map([
  [0x128, { below: 0x138, aroundAt: [17, 18], hasPlate: true, hasPot: true }],
  [0x109, { below: 0x119, aroundAt: [0], hasPlate: false, hasPot: true }],
  [0x10e, { below: 0x11e, aroundAt: [], hasPlate: true, hasPot: false }],
]);
const PART_HEIGHTS = [0, 1.5, 8] as const;
const POT_SHADE = { reach: 4, share: 0.6 } as const;
const PLATE_SHADE = { reach: 2, share: 0.34 } as const;

export { GROUND_PART, PART_HEIGHTS, PLATE_PART, PLATE_SHADE, POT_KINDS, POT_PART, POT_PX, POT_SHADE, TURNED };
