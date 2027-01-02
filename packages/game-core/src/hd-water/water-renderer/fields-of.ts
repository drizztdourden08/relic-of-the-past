/* @layer bridge-wasm @kind logic */
import { bakeField, dropField } from '../water-field';
import type { WaterField } from '../water-field';
import type { WaterGround } from '../water-ground';
import { advanceField } from './advance-field';
import { cancelField } from './cancel-field';
import { KEPT_FIELDS } from './water-renderer.constants';
import type { WaterGl } from './water-renderer.type';

const prepare = (water: WaterGl, inUse: Set<WaterGround>, ahead: readonly WaterGround[], isReady: boolean): void => {
  const { joined, fields } = water;
  const wanted = ahead.filter((ground) => !inUse.has(ground)).slice(0, Math.max(0, KEPT_FIELDS - inUse.size));
  if (joined.coming && !wanted.includes(joined.coming.ground)) cancelField(water);
  const next = joined.coming?.ground ?? wanted.find((ground) => !fields.has(ground));
  if (isReady && next) advanceField(water, next, 1);
  for (const ground of wanted) inUse.add(ground);
};

const fieldsOf = (water: WaterGl, grounds: readonly WaterGround[], ahead: readonly WaterGround[] = []): WaterField[] => {
  const { gl, bakes, fields, joined } = water;
  const inUse = new Set(grounds), isJoined = grounds.some((ground) => ground.parts);
  const isReady = grounds.every((ground) => fields.has(ground));
  const shown = grounds.map((ground) => {
    if (joined.coming?.ground === ground) advanceField(water, ground);
    const field = fields.get(ground) ?? bakeField(gl, bakes, ground);
    fields.delete(ground);
    fields.set(ground, field);
    return field;
  });
  if (!isJoined) prepare(water, inUse, ahead, isReady);
  for (const [ground, field] of fields) {
    if (fields.size <= (isJoined ? inUse.size : KEPT_FIELDS)) break;
    if (inUse.has(ground)) continue;
    dropField(gl, field);
    fields.delete(ground);
  }
  return shown;
};

export { fieldsOf };
