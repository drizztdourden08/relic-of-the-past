/* @layer bridge-wasm @kind logic */
import type { StampAt } from '../water-life.type';
import { put } from './put';
import { ring } from './ring';
import { CROWN, FALL, FLATNESS, OUT } from './splashes.constants';

const crownSplash = (stamp: StampAt, kind: 'fall' | 'out'): void => {
  const look = (kind === 'fall' ? FALL : OUT)[stamp.phase];
  if (!look) return;
  const { layer, x, y, radius } = stamp, wide = radius + look.grow;
  ring(stamp, { grow: look.grow, gaps: look.gaps, front: look.crown > 0 ? 'white' : 'foam', back: 'light' });
  for (const [at, across] of CROWN.entries()) {
    const foot = y + Math.sqrt(Math.max(0, 1 - across * across)) * wide * FLATNESS, tall = look.crown - (at % 2) * 2;
    for (let up = 0; up < tall; up += 1) put(layer, { x: x + across * wide, y: foot - up, tone: up > tall - 3 ? 'white' : 'foam', isFront: true });
    if (look.drops > 0) put(layer, { x: x + across * (wide + 2), y: foot - look.drops - (at % 3), tone: at % 2 ? 'foam' : 'white', isFront: true });
  }
};

export { crownSplash };
