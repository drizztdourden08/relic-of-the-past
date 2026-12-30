/* @layer bridge-wasm @kind logic */
import type { StampAt } from '../water-life.type';
import { put } from './put';
import { FLATNESS, SWIM_PHASES, WAKE_STEPS } from './splashes.constants';

const swimWake = ({ layer, x, y, radius, phase, way }: StampAt): void => {
  const beat = phase % SWIM_PHASES, bow = radius + 1 + (beat === 1 ? 1 : 0), ahead = Math.atan2(way[1], way[0]);
  for (let turn = -1.15; turn <= 1.15; turn += 0.8 / bow) {
    const across = Math.cos(ahead + turn), down = Math.sin(ahead + turn);
    const tone = Math.abs(turn) < 0.55 ? 'white' : 'foam';
    put(layer, { x: x + across * bow, y: y + down * bow * FLATNESS, tone, isFront: down > 0 });
    if (Math.abs(turn) < 0.8) put(layer, { x: x + across * (bow + 1), y: y + down * (bow + 1) * FLATNESS, tone: 'light', isFront: down > 0 });
  }
  for (const side of [-1, 1]) {
    for (let step = 0; step < WAKE_STEPS; step += 1) {
      const back = radius * 0.6 + step * 5 + beat * 1.6, wide = radius * 0.8 + step * 2.1 + beat * 0.7;
      const col = x - way[0] * back - way[1] * side * wide, row = y - (way[1] * back - way[0] * side * wide) * (way[1] === 0 ? FLATNESS * 1.6 : 1);
      put(layer, { x: col, y: row, tone: step < 2 ? 'foam' : 'light', isFront: false });
      put(layer, { x: col - way[0] - 1, y: row, tone: 'light', isFront: false });
    }
  }
};

export { swimWake };
