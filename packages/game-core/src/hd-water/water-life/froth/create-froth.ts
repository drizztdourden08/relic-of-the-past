/* @layer bridge-wasm @kind logic */
import { put } from '../splashes';
import type { LifeFrame, Push, StampLayer } from '../water-life.type';
import { BORN_PER_PX, LANDING_PUSH, LANDING_RADIUS, LONGEST_STEP_S, MOST_FLECKS, MOST_LANDINGS, PULL } from './froth.constants';
import type { Fleck, Froth } from './froth.type';
import { halfOf } from './half-of';
import { newFleck } from './new-fleck';

const flightOf = ({ rise }: Fleck): number => (2 * rise) / PULL;

const highOf = ({ rise, age }: Fleck): number => Math.max(0, rise * age - (PULL * age * age) / 2);

const born = ({ places, shown, left, top, width, height }: LifeFrame, step: number): Fleck[] => (shown.hasFalls ? places : []).flatMap(({ ground, home }) => ground.feet.flatMap((foot) => {
  const x = home[0] + foot.left - left, y = home[1] + foot.y - top;
  if (x > width || x + foot.right - foot.left < 0 || y < 0 || y > height + PULL) return [];
  const wanted = halfOf(foot) * 2 * BORN_PER_PX * step;
  return Array.from({ length: Math.floor(wanted + Math.random()) }, () => newFleck(foot, home));
}));

const createFroth = (): Froth => {
  const now: { flecks: Fleck[]; time: number } = { flecks: [], time: 0 };

  const move = (fleck: Fleck, step: number): Push | null => {
    const flight = flightOf(fleck), wasFlying = fleck.age < flight;
    fleck.age += step;
    if (wasFlying) Object.assign(fleck, { x: fleck.x + fleck.across * step, ground: fleck.ground + fleck.down * step });
    return wasFlying && fleck.age >= flight && fleck.isFar ? [fleck.x, fleck.ground, LANDING_RADIUS, LANDING_PUSH] : null;
  };

  const draw = (fleck: Fleck, { left, top }: LifeFrame, layer: StampLayer): void => {
    const isResting = fleck.age >= flightOf(fleck), tone = fleck.isWhite && !isResting ? 'white' : 'foam';
    put(layer, { x: fleck.x - left, y: fleck.ground - highOf(fleck) - top, tone: isResting && !fleck.isWhite ? 'light' : tone, isFront: false });
  };

  return {
    follow: (frame, layer) => {
      const step = Math.min(LONGEST_STEP_S, Math.max(0, (frame.time - now.time) / 1000));
      now.time = frame.time;
      const landed = now.flecks.map((fleck) => move(fleck, step)).filter((push) => push !== null);
      now.flecks = [...now.flecks.filter((fleck) => fleck.age < flightOf(fleck) + fleck.rest), ...born(frame, step)].slice(-MOST_FLECKS);
      for (const fleck of now.flecks) draw(fleck, frame, layer);
      return landed.slice(0, MOST_LANDINGS);
    },
  };
};

export { createFroth };
