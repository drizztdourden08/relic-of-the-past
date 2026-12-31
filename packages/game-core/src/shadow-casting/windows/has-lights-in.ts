/* @layer bridge-wasm @kind logic */
import { outdoorDoorsOf, outdoorWindowsOf } from '@rotp/game-data/light-data';
import type { PixelBox } from './windows.type';
import { WIDE_HOLE_BOX } from './windows.constants';

const isMeeting = (one: PixelBox, other: PixelBox): boolean =>
  one.x < other.x + other.width && one.x + one.width > other.x && one.y < other.y + other.height && one.y + one.height > other.y;

const hasLightsIn = (screenId: number, box: PixelBox): boolean =>
  outdoorWindowsOf(screenId).some(({ left, top, drawing: { width, height } }) => isMeeting(box, { x: left, y: top, width, height }))
  || outdoorDoorsOf(screenId).some(({ left, top }) => isMeeting(box, { ...WIDE_HOLE_BOX, x: left + WIDE_HOLE_BOX.x, y: top + WIDE_HOLE_BOX.y }));

export { hasLightsIn };
