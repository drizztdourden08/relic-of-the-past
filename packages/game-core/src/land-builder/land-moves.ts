/* @layer bridge-wasm @kind logic */
import type { BuiltLand } from './land-builder.type';

const landMoves = ({ scene, aboveWater }: BuiltLand): ArrayBufferLike[] =>
  [scene.surface, scene.plan, scene.marks, scene.tint, scene.land, scene.glass, scene.added, scene.halves?.surface, scene.halves?.plan, aboveWater].flatMap((part) => (part ? [part.buffer] : []));

export { landMoves };
