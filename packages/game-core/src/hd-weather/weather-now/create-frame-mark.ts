/* @layer bridge-wasm @kind logic */
import type { FrameMark } from './weather-now.type';

const createFrameMark = (): FrameMark => {
  const now = { time: -1, share: 0, isLate: false, asked: -1, askedBefore: -1 };
  return {
    set: (time, share) => { Object.assign(now, { time, share, isLate: now.asked === time }); },
    of: (time) => {
      if (now.asked !== time) Object.assign(now, { asked: time, askedBefore: now.asked });
      const isKnown = now.time === time || (now.isLate && now.time === now.askedBefore);
      return isKnown ? now.share : 0;
    },
  };
};

export { createFrameMark };
