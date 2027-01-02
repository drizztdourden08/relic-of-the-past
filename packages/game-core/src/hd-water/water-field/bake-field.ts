/* @layer bridge-wasm @kind logic */
import type { WaterGround } from '../water-ground';
import { fieldInSteps } from './field-in-steps';
import type { FieldPasses, WaterField } from './water-field.type';

const bakeField = (gl: WebGL2RenderingContext, passes: FieldPasses, ground: WaterGround): WaterField => {
  const { field, steps } = fieldInSteps(gl, passes, ground);
  for (const step of steps) step();
  return field;
};

export { bakeField };
