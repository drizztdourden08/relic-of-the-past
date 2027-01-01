/* @layer bridge-wasm @kind logic */
import { dropField } from '../water-field';
import { cancelField } from './cancel-field';
import type { WaterGl } from './water-renderer.type';

const closeWaterGl = (water: WaterGl): void => {
  cancelField(water);
  const { gl, bakes, surface, relief, entries, palette, stamps, kinds, ripples, fields } = water;
  const { classes, join, distance, spread, field, heights, mirror, fade, falls, pools } = bakes;
  for (const pass of [classes, join, distance, spread, field, heights, mirror, fade, falls, pools, surface, relief]) pass.dispose();
  for (const known of fields.values()) dropField(gl, known);
  gl.deleteTexture(entries);
  gl.deleteTexture(palette);
  gl.deleteTexture(stamps);
  gl.deleteTexture(kinds);
  ripples?.dispose();
};

export { closeWaterGl };
