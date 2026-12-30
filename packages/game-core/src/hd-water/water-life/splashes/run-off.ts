/* @layer bridge-wasm @kind logic */
import { DRIP_MS, RUN_OFF_MS } from '../water-life.constants';
import type { Body, StampLayer } from '../water-life.type';
import { put } from './put';
import { DRIP_COLUMNS } from './splashes.constants';

const runOff = (layer: StampLayer, { cast, x, foot, halfWidth, sunk }: Body, age: number): void => {
  if (age < 0 || age > RUN_OFF_MS) return;
  const line = foot - sunk, tall = Math.max(6, line - cast.top), beat = Math.floor(age / DRIP_MS), kept = 1 - age / RUN_OFF_MS;
  for (const [at, across] of DRIP_COLUMNS.entries()) {
    if (at / DRIP_COLUMNS.length > kept + 0.2) continue;
    const down = (beat * 2 + at * 5) % (tall + 3), col = x + across * halfWidth * 0.82;
    for (let trail = 0; trail < 3; trail += 1) {
      const row = cast.top + 3 + down - trail;
      if (row < line && row > cast.top + 2) put(layer, { x: col, y: row, tone: trail === 0 ? 'white' : 'foam', isFront: true });
    }
    if (Math.abs(across) > 0.9) put(layer, { x: col + Math.sign(across) * (1 + beat % 3), y: cast.top + 5 + (beat * 3 + at * 7) % tall, tone: 'foam', isFront: true });
  }
};

export { runOff };
