/* @layer bridge-wasm @kind logic */
import { dropField } from '../water-field';
import type { WaterGl } from './water-renderer.type';

const cancelField = ({ gl, joined }: WaterGl): void => {
  const { coming } = joined;
  if (!coming) return;
  coming.made.steps.at(-1)?.();
  dropField(gl, coming.made.field);
  joined.coming = null;
};

export { cancelField };
