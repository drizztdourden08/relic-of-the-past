/* @layer bridge-wasm @kind logic */
import { LONGEST_CAST } from './renderer.constants';
import type { CastLight } from './renderer.type';

const castLength = (tall: number, { flat, lamp }: CastLight): number => {
  if (!lamp) return Math.min(LONGEST_CAST, tall / Math.max(0.05, flat[2]));
  const untilDark = Math.max(0, lamp.reach - lamp.away);
  return lamp.height <= tall ? untilDark : Math.min(untilDark, (lamp.away * tall) / (lamp.height - tall));
};

export { castLength };
