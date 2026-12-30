/* @layer bridge-wasm @kind logic */
import { bakeField, dropField } from '../water-field';
import type { WaterField } from '../water-field';
import type { WaterGround } from '../water-ground';
import { KEPT_FIELDS } from './water-renderer.constants';
import type { WaterGl } from './water-renderer.type';

const fieldOf = ({ gl, bakes, fields }: WaterGl, ground: WaterGround): WaterField => {
  const known = fields.get(ground);
  if (known) return known;
  const field = bakeField(gl, bakes, ground);
  fields.set(ground, field);
  const [oldest] = fields;
  if (oldest && fields.size > KEPT_FIELDS) {
    dropField(gl, oldest[1]);
    fields.delete(oldest[0]);
  }
  return field;
};

export { fieldOf };
