/* @layer bridge-wasm @kind logic */
import { FULL_TURN } from '../snow-field';
import { POWDER } from './snow-drifts.constants';
import type { Burst, DriftState } from './snow-drifts.type';

const throwPowder = ({ dice, powder }: DriftState, { x, y, many, across = 0, down = 0, up, spread, z = POWDER.start }: Burst): void => {
  for (let count = 0; count < many; count += 1) {
    const turn = dice() * FULL_TURN, speed = dice() * spread;
    powder.push({
      x: x + (dice() - 0.5) * POWDER.wide, y: y + (dice() - 0.5) * POWDER.deep, z: z + dice() * POWDER.more, across: across + Math.cos(turn) * speed, down: down + Math.sin(turn) * speed * POWDER.flat,
      up: up * (POWDER.upLeast + dice() * POWDER.upMore), size: dice() < POWDER.big ? 1 : 2, life: POWDER.life, mass: 0,
    });
  }
};

export { throwPowder };
