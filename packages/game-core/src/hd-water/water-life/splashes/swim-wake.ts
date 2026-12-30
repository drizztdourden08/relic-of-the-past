/* @layer bridge-wasm @kind logic */
import type { StampAt } from '../water-life.type';
import { put } from './put';
import { FLATNESS, SWIM_PHASES } from './splashes.constants';

const swimWake = ({ layer, x, y, radius, phase, way }: StampAt): void => {
  const beat = phase % SWIM_PHASES, bow = radius + 1 + (beat === 1 ? 1 : 0), ahead = Math.atan2(way[1], way[0]);
  for (let turn = -1.15; turn <= 1.15; turn += 0.8 / bow) {
    const across = Math.cos(ahead + turn), down = Math.sin(ahead + turn);
    const tone = Math.abs(turn) < 0.55 ? 'white' : 'foam';
    put(layer, { x: x + across * bow, y: y + down * bow * FLATNESS, tone, isFront: down > 0 });
    if (Math.abs(turn) < 0.8) put(layer, { x: x + across * (bow + 1), y: y + down * (bow + 1) * FLATNESS, tone: 'light', isFront: down > 0 });
  }
};

export { swimWake };
