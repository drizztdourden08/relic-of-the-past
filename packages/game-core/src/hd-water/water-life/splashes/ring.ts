/* @layer bridge-wasm @kind logic */
import type { TONES } from '../water-life.constants';
import type { StampAt } from '../water-life.type';
import { put } from './put';
import { FLATNESS, SECTORS } from './splashes.constants';

interface RingLook {
  grow: number;
  gaps: number;
  front: keyof typeof TONES;
  back: keyof typeof TONES;
}

const ring = ({ layer, x, y, radius }: StampAt, { grow, gaps, front, back }: RingLook): void => {
  const wide = radius + grow, tall = Math.max(2, wide * FLATNESS), steps = Math.ceil(wide * 7);
  for (let step = 0; step < steps; step += 1) {
    const turn = step / steps * Math.PI * 2, isFront = Math.sin(turn) > 0;
    if ((gaps >> Math.floor(step / steps * SECTORS)) & 1) continue;
    put(layer, { x: x + Math.cos(turn) * wide, y: y + Math.sin(turn) * tall, tone: isFront ? front : back, isFront });
  }
};

export { ring };
