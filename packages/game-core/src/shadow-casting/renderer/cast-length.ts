/* @layer bridge-wasm @kind logic */
import { LONGEST_CAST } from './renderer.constants';
import type { CastLight } from './renderer.type';

const castLength = (tall: number, { flat, lamp }: CastLight): number => {
  if (!lamp) return Math.min(LONGEST_CAST, tall / Math.max(0.05, flat[2]));
  const untilDark = Math.max(0, lamp.reach - lamp.away);
  // The receiver can be on a lower floor than the caster. A flat-floor projection
  // cuts those rays at the edge of the scissor before the shader can test the ledge.
  return Math.min(LONGEST_CAST, untilDark);
};

export { castLength };
