/* @layer bridge-wasm @kind logic */
import type { ShownPlace } from './renderer.type';

const meetingSides = (part: ShownPlace, other: ShownPlace | undefined): readonly number[] => {
  if (!other) return [0, 0, 0, 0];
  const left = part.place.left - other.place.left, top = part.place.top - other.place.top;
  const { width, height } = part.scene;
  return [left + other.scene.width === 0, top + other.scene.height === 0, left === width, top === height].map((meets) => (meets ? part.seam : 0));
};

export { meetingSides };
