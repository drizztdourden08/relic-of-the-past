/* @layer bridge-wasm @kind logic */
import { FIELD_CHANNELS, isOpenAt, PILE } from '../snow-field';
import type { FieldStep } from '../snow-field';
import { HOLD } from '../snow-land';
import { valueAt } from '../snow-land/value-at';
import { FLOAT, PUSH, ROLL } from './ash-field.constants';
import type { AshState, Push, Speck } from './ash-field.type';
import { layAsh } from './ash-mass';
import { isSheltered } from './is-sheltered';

const pushSpeck = (speck: Speck, pushes: readonly Push[]): void => {
  for (const { x, y, across, down, reach } of pushes) {
    const near = 1 - Math.hypot(speck.x - x, (speck.y - y) * PUSH.flat) / reach;
    if (near <= 0 || speck.z >= PUSH.high) continue;
    speck.across += across * PUSH.share * near;
    speck.down += down * PUSH.share * near;
  }
};

const driftSpeck = ({ land, seconds }: AshState, speck: Speck, { windAt }: FieldStep): void => {
  const swirl = Math.sin(seconds * FLOAT.swirlSpeed + speck.turn + speck.x * FLOAT.swirlPlace) * FLOAT.swirl, air = windAt(speck.x, speck.y);
  const isCalm = speck.z < FLOAT.shelterZ && speck.age % FLOAT.shelterEvery === 0 && isSheltered(land, Math.floor(speck.x), Math.floor(speck.y), air);
  const share = (speck.z < FLOAT.lowZ ? FLOAT.lowShare : FLOAT.highShare) * (isCalm ? FLOAT.shelterShare : 1), aside = speck.age < FLOAT.asideFrames ? 1 : FLOAT.lateAside;
  speck.across += (air.x * share - speck.across) * FLOAT.pull + swirl + speck.asideX * aside;
  speck.down += (air.y * share - speck.down) * FLOAT.pullDown + swirl * FLOAT.swirlDown + speck.asideY * aside;
};

const stopAtWall = ({ land }: AshState, speck: Speck): void => {
  const x = Math.floor(speck.x + speck.across * FLOAT.look), y = Math.floor(speck.y + speck.down * FLOAT.look), isInside = x >= 0 && y >= 0 && x < land.width && y < land.height;
  if (speck.z >= FLOAT.wallZ || !isInside || isOpenAt(land, x, y)) return;
  Object.assign(speck, { across: speck.across * FLOAT.wallKeeps, down: speck.down * FLOAT.wallKeeps, asideX: 0, asideY: 0, up: speck.up - FLOAT.wallFall });
};

const moveSpeck = (speck: Speck): void => {
  speck.up = Math.max(FLOAT.fastest, speck.up * FLOAT.drag - FLOAT.fall);
  speck.x += speck.across;
  speck.y += speck.down;
  speck.z += speck.up;
  speck.radius = Math.min(FLOAT.mostRadius, speck.radius + FLOAT.grows + (speck.age < FLOAT.young ? FLOAT.youngGrows : 0));
};

const rollsOn = ({ land, field, dice }: AshState, speck: Speck): boolean => {
  const x = Math.floor(speck.x), y = Math.floor(speck.y), cell = y * land.width + x;
  if (speck.hops > ROLL.hops || !isOpenAt(land, x, y)) return false;
  const isBare = valueAt(field.data, cell * FIELD_CHANNELS) > ROLL.bareFrom && valueAt(field.data, cell * FIELD_CHANNELS + PILE) < ROLL.bareTo, likes = Math.min(1, valueAt(land.hold, cell * HOLD.channels) / ROLL.likes);
  if (dice() > (isBare ? ROLL.bare : ROLL.open - likes * ROLL.open)) return false;
  speck.hops += 1;
  speck.z = ROLL.z;
  speck.up = ROLL.up + dice() * ROLL.upMore;
  speck.across += speck.asideX * ROLL.push;
  speck.down += speck.asideY * ROLL.push;
  speck.age = Math.max(ROLL.age, speck.age);
  return true;
};

const isDown = (state: AshState, speck: Speck): boolean => {
  if (speck.z > 0) return false;
  if (speck.age < FLOAT.leastAge) {
    speck.z = FLOAT.restZ;
    return false;
  }
  return !rollsOn(state, speck);
};

const floatAsh = (state: AshState, step: FieldStep): void => {
  const pushes: Push[] = step.bodies.filter(({ across, down }) => Math.hypot(across, down) > PUSH.speed).map(({ x, y, across, down, halfWidth }) => ({ x, y: y - 1, across, down, reach: PUSH.reach + halfWidth }));
  for (let at = state.specks.length - 1; at >= 0; at -= 1) {
    const speck = state.specks[at];
    if (!speck) continue;
    speck.age += 1;
    pushSpeck(speck, pushes);
    driftSpeck(state, speck, step);
    stopAtWall(state, speck);
    moveSpeck(speck);
    if (!isDown(state, speck)) continue;
    layAsh(state, speck);
    state.specks.splice(at, 1);
  }
};

export { floatAsh };
