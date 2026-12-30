/* @layer renderer-components @kind constants */
import type { PadLook, PadPart, PadSpot } from '@app/input/pad-art';

const HALO_ROOM = 3.5;

const DRAWN_SHARE: Readonly<Partial<Record<PadLook, Partial<Record<PadPart['anchor'], number>>>>> = {
  gamecube: { 'face.west': 0.7 },
};

const STICK_MARKS: Readonly<Partial<Record<PadPart['anchor'], string>>> = { 'stick.left': 'L', 'stick.right': 'R' };

const C_STICK = 'C';

const CAP_RATIO = 0.6;

const WELL_GAP = 0.06;

const IDLE_CROSS = { up: false, right: false, down: false, left: false };

const ICON_BOX = '-20 -20 40 40';

const ICON_SPOT: Readonly<Record<PadPart['kind'], PadSpot>> = {
  button: { x: 0, y: 0, r: 16 }, analog: { x: 0, y: 0, r: 15 }, stick: { x: 0, y: 0, r: 17.5 }, dpad: { x: 0, y: 0, r: 16 },
};

const EXTRA_ROW = { perRow: 4, centre: 200, top: 222, height: 18, gap: 6, letter: 7, room: 14, step: 24 };

const EXTRA_HALF_HEIGHT = EXTRA_ROW.height / 2;

export {
  CAP_RATIO, C_STICK, DRAWN_SHARE, EXTRA_HALF_HEIGHT, EXTRA_ROW, HALO_ROOM, ICON_BOX, ICON_SPOT, IDLE_CROSS, STICK_MARKS, WELL_GAP,
};
