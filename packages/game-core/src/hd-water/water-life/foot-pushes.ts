/* @layer bridge-wasm @kind logic */
import { FOOT_MS, FOOT_PUSH, FOOT_PUSHES, FOOT_RADIUS, GOLDEN } from './water-life.constants';
import type { LifeFrame, Push } from './water-life.type';

const footPushes = ({ places, shown, left, top, width, height, time }: LifeFrame): Push[] => {
  if (!shown.hasFalls) return [];
  const seen = places.flatMap(({ ground, home }) => ground.feet.map(({ left: from, right, y }) => [home[0] + from, home[0] + right, home[1] + y] as const))
    .filter(([from, to, y]) => to > left && from < left + width && y > top && y < top + height);
  const beat = Math.floor(time / FOOT_MS);
  return Array.from({ length: Math.min(FOOT_PUSHES, seen.length) }, (_, at): Push[] => {
    const dice = ((beat + at * 7) * GOLDEN) % 1, foot = seen[Math.floor(dice * seen.length)];
    return foot ? [[foot[0] + (dice * 13 % 1) * (foot[1] - foot[0]), foot[2], FOOT_RADIUS, FOOT_PUSH * (dice * 29 % 1 > 0.5 ? 1 : -1)]] : [];
  }).flat();
};

export { footPushes };
