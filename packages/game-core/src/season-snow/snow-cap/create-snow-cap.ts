/* @layer bridge-wasm @kind logic */
import { LINK_KIND } from '../../seasons/season-movers';
import { CAP } from './snow-cap.constants';
import type { SnowCap } from './snow-cap.type';

const createSnowCap = (): SnowCap => {
  const now = { depth: 0 };
  return {
    depth: () => now.depth,
    step: ({ bodies, fall, ticks }) => {
      const link = bodies.find(({ key }) => key.startsWith(`${LINK_KIND}-`));
      if (!link || link.height > 0 || Math.hypot(link.across, link.down) > CAP.moves) {
        const isShaken = now.depth > CAP.shaken;
        now.depth = 0;
        return isShaken && link ? link : null;
      }
      now.depth = Math.min(CAP.most, now.depth + ticks * CAP.perTick * Math.min(CAP.fastest, fall / CAP.usualFall));
      return null;
    },
  };
};

export { createSnowCap };
