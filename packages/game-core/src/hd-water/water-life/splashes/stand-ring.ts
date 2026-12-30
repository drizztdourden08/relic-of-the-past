/* @layer bridge-wasm @kind logic */
import type { StampAt } from '../water-life.type';
import { ring } from './ring';
import { STAND } from './splashes.constants';

const standRing = (stamp: StampAt): void => {
  const look = STAND[stamp.phase % STAND.length];
  if (look) ring(stamp, look);
};

export { standRing };
