/* @layer bridge-wasm @kind logic */
import { bakeField, dropField } from '../water-field';
import type { WaterField } from '../water-field';
import type { WaterGround } from '../water-ground';
import { KEPT_FIELDS } from './water-renderer.constants';
import type { WaterGl } from './water-renderer.type';

const fieldsOf = ({ gl, bakes, fields, joined }: WaterGl, grounds: readonly WaterGround[]): WaterField[] => {
  const shown = grounds.map((ground) => {
    const field = fields.get(ground) ?? bakeField(gl, bakes, ground);
    fields.delete(ground);
    fields.set(ground, field);
    return field;
  });
  const inUse = new Set(grounds);
  for (const [ground, field] of fields) {
    if (fields.size <= (joined.standing && inUse.has(joined.standing.ground) ? inUse.size : KEPT_FIELDS)) break;
    if (inUse.has(ground)) continue;
    dropField(gl, field);
    fields.delete(ground);
  }
  return shown;
};

export { fieldsOf };
