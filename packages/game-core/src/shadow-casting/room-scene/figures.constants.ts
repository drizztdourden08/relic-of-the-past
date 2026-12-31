/* @layer bridge-wasm @kind constants */
import type { PotKind, StatueKind } from './figures.type';

const POT_PX = 16;
const POT_SIZE = { width: POT_PX, height: POT_PX } as const;
const TURNED = 0x4000;
const GROUND_PART = 0;
const PLATE_PART = 1;
const BODY_PART = 2;
const POT_KINDS: ReadonlyMap<number, PotKind> = new Map([
  [0x128, { below: 0x138, aroundAt: [17, 18], hasPlate: true, hasPot: true }],
  [0x109, { below: 0x119, aroundAt: [0], hasPlate: false, hasPot: true }],
  [0x10e, { below: 0x11e, aroundAt: [], hasPlate: true, hasPot: false }],
]);
const POT_HEIGHT = 8;
const PLATE_HEIGHT = 1.5;
const STATUES: ReadonlyMap<number, StatueKind> = new Map([
  [0x14a, { half: [0x14a, 0x14b], left: [0x14a, 0x15a, 0x16a, 0x17a] }],
  [0x104, { half: [0x104, 0x105], left: [0x104, 0x114, 0x124, 0x134] }],
  [0xf7, { half: [0xf7], left: [0xf7, 0xe6, 0xf6] }],
]);
const FRAME_SHARE = 0.9;
const PLATE_CORNER_PX = 3;
const BODY_SHADE = { reach: 4, share: 0.6 } as const;
const PLATE_SHADE = { reach: 2, share: 0.34 } as const;

export {
  BODY_PART, BODY_SHADE, FRAME_SHARE, GROUND_PART, PLATE_CORNER_PX, PLATE_HEIGHT, PLATE_PART, PLATE_SHADE, POT_HEIGHT, POT_KINDS, POT_PX, POT_SIZE, STATUES, TURNED,
};
