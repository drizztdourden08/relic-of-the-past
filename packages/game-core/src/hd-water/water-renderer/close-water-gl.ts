/* @layer bridge-wasm @kind logic */
import { dropField } from '../water-field';
import type { WaterGl } from './water-renderer.type';

const closeWaterGl = ({ gl, bakes, surface, relief, entries, palette, stamps, kinds, ripples, fields }: WaterGl): void => {
  const { classes, join, distance, spread, field, heights, mirror, fade } = bakes;
  for (const pass of [classes, join, distance, spread, field, heights, mirror, fade, surface, relief]) pass.dispose();
  for (const known of fields.values()) dropField(gl, known);
  gl.deleteTexture(entries);
  gl.deleteTexture(palette);
  gl.deleteTexture(stamps);
  gl.deleteTexture(kinds);
  ripples?.dispose();
};

export { closeWaterGl };
