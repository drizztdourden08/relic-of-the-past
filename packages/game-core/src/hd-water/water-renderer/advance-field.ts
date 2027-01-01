/* @layer bridge-wasm @kind logic */
import { fieldInSteps } from '../water-field';
import type { WaterGround } from '../water-ground';
import { cancelField } from './cancel-field';
import type { WaterGl } from './water-renderer.type';

const advanceField = (water: WaterGl, ground: WaterGround, budget = Infinity): boolean => {
  const { gl, joined, fields, bakes } = water;
  if (joined.coming?.ground !== ground) {
    cancelField(water);
    joined.coming = { ground, made: fieldInSteps(gl, bakes, ground), done: 0 };
  }
  const coming = joined.coming, { made, done } = coming;
  for (const step of made.steps.slice(done, done + budget)) {
    step();
    coming.done += 1;
  }
  if (coming.done < made.steps.length) return false;
  fields.set(ground, made.field);
  joined.coming = null;
  return true;
};

export { advanceField };
