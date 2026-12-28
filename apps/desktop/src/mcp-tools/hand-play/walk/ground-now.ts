/* @layer renderer-app @kind logic */
import { readWalkField } from '@rotp/game-core';
import type { DevCore } from '@rotp/game-core';
import { walkGround } from '@rotp/navigation';
import type { NodeTest, WalkGround } from '@rotp/navigation';
import { LARGE_AREA_PX } from '../hand-play.constants';
import type { LiveScreen } from '../hand-play.type';

const groundNow = (core: DevCore, { report, isBarred }: LiveScreen, isLearned: NodeTest = () => false): WalkGround | null => {
  const field = readWalkField(core, report.areaSize.width >= LARGE_AREA_PX);
  return field ? walkGround(field, (node) => isBarred(node) || isLearned(node)) : null;
};

export { groundNow };
