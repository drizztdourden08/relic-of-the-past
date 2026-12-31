/* @layer bridge-wasm @kind logic */
import { isOpenAt } from '../snow-field';
import type { FieldStep } from '../snow-field';
import { WIND } from './ash-field.constants';
import type { AshState } from './ash-field.type';
import { liftAsh } from './lift-ash';
import { isSheltered } from './is-sheltered';

const blowAsh = (state: AshState, { view, windAt, isWet }: FieldStep): void => {
  if (isWet) return;
  const { dice, land, specks } = state;
  for (let look = 0; look < WIND.looks; look += 1) {
    const x = Math.floor(view.left + dice() * view.width), y = Math.floor(view.top + dice() * view.height);
    if (!isOpenAt(land, x, y)) continue;
    const air = windAt(x, y), wind = Math.hypot(air.x, air.y);
    if (wind < WIND.least || dice() > (wind - WIND.from) * WIND.chance || isSheltered(land, x, y, air)) continue;
    const mass = liftAsh(state, { x, y, halfWidth: WIND.halfWidth, halfDepth: WIND.halfDepth, share: Math.min(WIND.mostShare, wind * WIND.share) });
    if (mass < WIND.leastMass) continue;
    for (let count = 0; count < WIND.many; count += 1) {
      specks.push({
        x: x + dice() * WIND.wide, y: y + dice() * WIND.deep, z: WIND.z, across: air.x * WIND.along, down: air.y * WIND.along, up: WIND.up + dice() * WIND.upMore * wind, mass: mass / WIND.many,
        radius: WIND.radius + dice(), age: WIND.age, turn: dice() * 100, isHot: dice() < WIND.hot, asideX: 0, asideY: 0, hops: 0,
      });
    }
  }
};

export { blowAsh };
