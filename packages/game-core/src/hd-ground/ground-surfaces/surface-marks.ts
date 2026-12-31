/* @layer bridge-wasm @kind logic */
import { CALM_STONE, ROLE, SURFACE, SURFACE_BYTES, SURFACE_LOOKS } from './ground-surfaces.constants';
import type { Pairs } from './ground-surfaces.type';

const surfaceMarks = (inks: Uint8Array, surface: number, pairs: Pairs): Uint8Array | null => {
  const look = SURFACE_LOOKS.get(surface), marks = new Uint8Array(inks.length * SURFACE_BYTES);
  if (surface === SURFACE.sand) return marks.map((_, at) => (at % SURFACE_BYTES === 0 ? ROLE.sand : 0));
  if (!look) return null;
  for (const [at, ink] of inks.entries()) {
    const isFace = look.faces.includes(ink), others = isFace ? look.joints : look.faces;
    if (!isFace && !look.joints.includes(ink)) continue;
    marks.set([isFace ? look.roles.face : look.roles.joint, pairs.numberOf(ink, others[0] ?? ink), surface === SURFACE.altar ? CALM_STONE : 0], at * SURFACE_BYTES);
  }
  return marks;
};

export { surfaceMarks };
