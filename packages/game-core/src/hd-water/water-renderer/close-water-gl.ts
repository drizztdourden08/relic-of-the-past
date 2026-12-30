/* @layer bridge-wasm @kind logic */
import { dropField } from '../water-field';
import type { WaterGl } from './water-renderer.type';

const closeWaterGl = ({ gl, bakes, surface, relief, entries, palette, fields }: WaterGl): void => {
  const { classes, join, distance, spread, field } = bakes;
  for (const pass of [classes, join, distance, spread, field, surface, relief]) pass.dispose();
  for (const known of fields.values()) dropField(gl, known);
  gl.deleteTexture(entries);
  gl.deleteTexture(palette);
};

export { closeWaterGl };
