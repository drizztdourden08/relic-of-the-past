/* @layer renderer-app @kind logic */
import type { Point } from '@rotp/game-core';
import { WALK_STEP } from '@rotp/navigation';
import { buttonMask } from './direction-mask';
import type { CrossRequest } from './go-through.type';
import { LANE_SLACK_PX } from './hand-play.constants';
import { linkAir } from './walk/link-air';

const laneMask = ({ core, exit: { standPosition: lane }, walk }: CrossRequest, world: Point): number => {
  if (!lane || !linkAir.isSwimming(core)) return 0;
  const isAcross = WALK_STEP[walk].row === 0;
  const gap = isAcross ? lane.y - world.y : lane.x - world.x;
  if (Math.abs(gap) <= LANE_SLACK_PX) return 0;
  if (isAcross) return buttonMask(gap < 0 ? 'up' : 'down');
  return buttonMask(gap < 0 ? 'left' : 'right');
};

export { laneMask };
