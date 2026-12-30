/* @layer bridge-wasm @kind logic */
import type { StampAt } from '../water-life.type';
import { put } from './put';
import { ring } from './ring';
import { WALK, WALK_DROPS } from './splashes.constants';

const walkSplash = (stamp: StampAt): void => {
  const look = WALK[stamp.phase % WALK.length];
  if (!look) return;
  const { layer, x, y, radius } = stamp;
  ring(stamp, { grow: look.grow, gaps: look.gaps, front: 'foam', back: 'light' });
  for (const [out, up, tone] of WALK_DROPS) put(layer, { x: x + look.side * (radius + out - 1), y: y + up - look.grow, tone, isFront: true });
};

export { walkSplash };
