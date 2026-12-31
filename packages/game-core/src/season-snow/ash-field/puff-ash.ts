/* @layer bridge-wasm @kind logic */
import { ASIDE, PUFF } from './ash-field.constants';
import type { AshState, Puff, Speck } from './ash-field.type';


const asideOf = ({ dice }: AshState, across: number, down: number, many: number): Pick<Speck, 'asideX' | 'asideY' | 'hops'> => {
  const speed = Math.hypot(across, down);
  if (speed < ASIDE.slow) return { asideX: 0, asideY: 0, hops: 0 };
  const side = (dice() < ASIDE.half ? -1 : 1) * (ASIDE.least + dice() * ASIDE.more) * (many > ASIDE.many ? ASIDE.fast : ASIDE.walk);
  return { asideX: (-down / speed) * side, asideY: (across / speed) * side * ASIDE.flat, hops: 0 };
};

const puffAsh = (state: AshState, { x, y, mass, many, across = 0, down = 0, up, spread = PUFF.spread, wide, ring = 0 }: Puff): void => {
  const { dice, specks } = state;
  if (mass <= 0) return;
  for (let count = 0; count < many; count += 1) {
    const turn = ring > 0 ? (count / many) * PUFF.round + dice() * PUFF.turn : dice() * PUFF.round, speed = ring > 0 ? ring * (PUFF.ringLeast + dice() * PUFF.ringMore) : dice() * spread, start = ring > 0 ? wide : dice() * wide;
    specks.push({
      x: x + Math.cos(turn) * start, y: y + Math.sin(turn) * start * PUFF.flat, z: dice() * PUFF.start,
      across: across * (PUFF.least + dice() * PUFF.more) + Math.cos(turn) * speed, down: down * (PUFF.least + dice() * PUFF.more) + Math.sin(turn) * speed * PUFF.flat, up: up * (PUFF.upLeast + dice() * PUFF.upMore),
      mass: mass / many, radius: PUFF.radius + dice() * PUFF.radiusMore, age: 0, turn: dice() * PUFF.turns, isHot: dice() < PUFF.hot, ...asideOf(state, across, down, many),
    });
  }
};

export { puffAsh };
