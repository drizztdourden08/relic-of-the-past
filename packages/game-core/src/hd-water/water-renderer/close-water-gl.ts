/* @layer bridge-wasm @kind logic */
import { dropField } from '../water-field';
import type { WaterGl } from './water-renderer.type';

const closeWaterGl = ({ gl, bakes, surface, relief, entries, palette, fields }: WaterGl): void => {
  for (const pass of [...Object.values(bakes), surface, relief]) pass.dispose();
  for (const field of fields.values()) dropField(gl, field);
  gl.deleteTexture(entries);
  gl.deleteTexture(palette);
};

export { closeWaterGl };
