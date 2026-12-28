/* @layer renderer-app @kind logic */
import { readWalkField } from '@rotp/game-core';
import type { DevCore } from '@rotp/game-core';
import { walkGround } from '@rotp/navigation';
import type { NodeTest, WalkGround } from '@rotp/navigation';
import { LARGE_AREA_PX } from '../hand-play.constants';
import type { LiveScreen } from '../hand-play.type';

const groundNow = (core: DevCore, { report }: LiveScreen, isBarred?: NodeTest): WalkGround | null => {
  const field = readWalkField(core, report.areaSize.width >= LARGE_AREA_PX);
  return field ? walkGround(field, isBarred) : null;
};

export { groundNow };
