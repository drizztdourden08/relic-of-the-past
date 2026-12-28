/* @layer renderer-lib @kind constants */
import type { PadLook, PadPart, PadSpot } from './pad-art.type';

const DRAWN_ROOM: Readonly<Partial<Record<PadPart['anchor'], Pick<PadSpot, 'y' | 'r'>>>> = {
  'shoulder.left': { y: 7, r: 1.55 },
  'shoulder.right': { y: 7, r: 1.55 },
  'trigger.left': { y: -9, r: 2 },
  'trigger.right': { y: -9, r: 2 },
  'meta.view': { y: 0, r: 1.15 },
  'meta.menu': { y: 0, r: 1.15 },
  'meta.capture': { y: 0, r: 1.15 },
};

const SHOULDER_ABOVE: Partial<Record<PadLook, number>> = { snes: -19 };

const ARM_RATIO = { reach: 0.66, size: 0.34 };

const ARMS: Readonly<Partial<Record<string, Pick<PadSpot, 'x' | 'y'>>>> = {
  DPAD_UP: { x: 0, y: -1 }, DPAD_DOWN: { x: 0, y: 1 }, DPAD_LEFT: { x: -1, y: 0 }, DPAD_RIGHT: { x: 1, y: 0 },
};

const STICK_ANCHORS: Readonly<Partial<Record<string, PadPart['anchor']>>> = {
  LEFT_X: 'stick.left', LEFT_Y: 'stick.left', LEFT_STICK: 'stick.left',
  RIGHT_X: 'stick.right', RIGHT_Y: 'stick.right', RIGHT_STICK: 'stick.right',
};

export { ARM_RATIO, ARMS, DRAWN_ROOM, SHOULDER_ABOVE, STICK_ANCHORS };
