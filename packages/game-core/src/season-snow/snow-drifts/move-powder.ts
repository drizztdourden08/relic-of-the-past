/* @layer bridge-wasm @kind logic */
import { isOpenAt, touchField } from '../snow-field';
import type { FieldStep } from '../snow-field';
import { LOOSE, POWDER } from './snow-drifts.constants';
import type { DriftState, Powder } from './snow-drifts.type';
import { putSnow } from './put-snow';

const carry = (speck: Powder, { windAt }: FieldStep): void => {
  const air = windAt(speck.x, speck.y);
  speck.across += (air.x * LOOSE.carried - speck.across) * LOOSE.pull;
  speck.down += (air.y * LOOSE.carried - speck.down) * LOOSE.pull;
  speck.up -= LOOSE.fall;
};

const fall = (speck: Powder): void => {
  speck.up -= POWDER.fall;
  speck.across *= POWDER.drag;
  speck.down *= POWDER.drag;
};

const layBack = (state: DriftState, { x, y, across, down, mass }: Powder): void => {
  putSnow(state, { x, y, mass }, { x: x - across * LOOSE.before, y: y - down * LOOSE.before });
  const col = Math.floor(x), row = Math.floor(y);
  touchField(state.field, { left: col - LOOSE.touch, top: row - LOOSE.touch, right: col + LOOSE.touch + 1, bottom: row + LOOSE.touch + 1 });
};

const movePowder = (state: DriftState, step: FieldStep): void => {
  for (const speck of state.powder) {
    if (speck.mass > 0) carry(speck, step);
    else fall(speck);
    speck.x += speck.across;
    speck.y += speck.down;
    speck.z += speck.up;
    speck.life = speck.z <= 0 || (speck.mass > 0 && !isOpenAt(state.land, Math.floor(speck.x), Math.floor(speck.y))) ? 0 : speck.life - 1;
  }
  for (let at = state.powder.length - 1; at >= 0; at -= 1) {
    const speck = state.powder[at];
    if (!speck || speck.life > 0) continue;
    if (speck.mass > 0) layBack(state, speck);
    state.powder.splice(at, 1);
  }
};

export { movePowder };
