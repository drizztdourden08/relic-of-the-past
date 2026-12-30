/* @layer bridge-wasm @kind logic */
import type { FallFoot } from '../../water-ground';
import { FAR_SHARE, FAR_SPEED, HIGH_HOP, LOW_HOP, PULL, REST_S, WHITE_SHARE } from './froth.constants';
import type { Fleck } from './froth.type';
import { halfOf } from './half-of';
import { landingLine } from './landing-line';

const between = ([low, high]: readonly [number, number]): number => low + Math.random() * (high - low);

const newFleck = (foot: FallFoot, home: readonly [x: number, y: number]): Fleck => {
  const share = Math.random() + Math.random() - 1, isFar = Math.random() < FAR_SHARE, half = halfOf(foot);
  const way = Math.random() * Math.PI, speed = isFar ? between(FAR_SPEED) : Math.random() * 5;
  return {
    x: home[0] + (foot.left + foot.right) / 2 + share * half, ground: home[1] + landingLine(foot, share) + Math.random() * Math.random() * 5 - 1,
    across: Math.cos(way) * speed, down: Math.sin(way) * speed * 0.6, rise: Math.sqrt(2 * PULL * between(isFar ? HIGH_HOP : LOW_HOP)),
    age: 0, rest: between(REST_S), isWhite: Math.random() < WHITE_SHARE, isFar,
  };
};

export { newFleck };
