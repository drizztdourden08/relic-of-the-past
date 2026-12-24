/* @layer renderer-app @kind logic */
import { devTeleport } from '@rotp/game-core';
import type { Point } from '@rotp/game-core';
import type { DropRun } from './collect-drops.type';
import { dropAim } from './drop-aim';
import { CONTACT_PX, PLACE_STEP_PX } from './drop-contact.constants';
import type { GroundDrop } from './live-drops.type';
import { onScreen } from './on-screen';
import { pixelGap } from './pixel-gap';

const steps = (from: number, to: number): number[] =>
  Array.from({ length: Math.floor((to - from) / PLACE_STEP_PX) + 1 }, (_unused, index) => from + index * PLACE_STEP_PX);

const OFFSETS: readonly Point[] = steps(CONTACT_PX.up, CONTACT_PX.down)
  .flatMap((y) => steps(CONTACT_PX.left, CONTACT_PX.right).map((x) => ({ x, y })));

const placeSpot = ({ core, live }: DropRun, drop: GroundDrop, flags: number): Point | null => {
  const { x: left, y: top } = live.report.areaOrigin;
  const aim = dropAim(drop);
  const spot = [{ x: 0, y: 0 }, ...OFFSETS]
    .map(({ x, y }) => ({ x: drop.standAt.x + x, y: drop.standAt.y + y }))
    .sort((one, other) => pixelGap(one, aim) - pixelGap(other, aim))
    .find((at) => onScreen(live, at) && devTeleport.checkPosition(core, { x: at.x - left, y: at.y - top }, flags).ok);
  return spot ?? null;
};

export { placeSpot };
