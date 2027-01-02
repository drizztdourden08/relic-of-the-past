/* @layer renderer-lib @kind logic */
import type { LandingAim } from './world-page.type';
import { ACROSS_COST } from './world-page.constants';

const landingToward = ({ places, offered, landing, heading: [x, y] }: LandingAim): number => {
  const from = places[landing - 1];
  if (!from) return landing;
  const costs = offered.flatMap((number): [number, number][] => {
    const to = places[number - 1];
    if (!to || number === landing) return [];
    const along = (to.x - from.x) * x + (to.y - from.y) * y;
    const across = Math.abs((to.x - from.x) * y - (to.y - from.y) * x);
    return along > 0 ? [[number, along + across * ACROSS_COST]] : [];
  });
  return costs.sort(([, one], [, other]) => one - other)[0]?.[0] ?? landing;
};

export { landingToward };
