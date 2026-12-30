/* @layer bridge-wasm @kind logic */
import { CALM } from '../flame-sway';
import type { Sway } from '../flame-sway';
import type { SceneLamp } from '../height-scene';
import { windowLevel } from '../windows';
import { FIRE_LIMIT, LAMP_LIMIT } from './renderer.constants';
import type { LightFrame, ShownPlace } from './renderer.type';

const fireLists = ({ scene, place }: ShownPlace, { view, clock }: LightFrame, sways: readonly Sway[]) => {
  const middle = [place.left + view.width / 2, place.top + view.height / 2] as const;
  const besideOf = ({ x, y, radius }: SceneLamp): number => Math.max(Math.abs(x - middle[0]) - view.width / 2, Math.abs(y - middle[1]) - view.height / 2) - radius;
  const seen = sways.length === 0 ? [] : scene.lamps.slice(0, LAMP_LIMIT)
    .map((lamp, at) => ({ lamp, sway: sways[at] ?? CALM, beside: besideOf(lamp), level: lamp.strength * (lamp.hours ? windowLevel(lamp.hours, clock.hour) : 1) }))
    .filter(({ beside, level }) => beside < 0 && level > 0).sort((one, other) => one.beside - other.beside).slice(0, FIRE_LIMIT);
  const fires = new Float32Array(FIRE_LIMIT * 4), moves = new Float32Array(FIRE_LIMIT * 4), levels = new Float32Array(FIRE_LIMIT);
  for (const [at, { lamp, sway, level }] of seen.entries()) {
    fires.set([lamp.x, lamp.y, lamp.height, lamp.radius], at * 4);
    moves.set([sway.x, sway.y, sway.reach, sway.strength], at * 4);
    levels[at] = level;
  }
  return { count: seen.some(({ lamp }) => lamp.isFire) ? seen.length : 0, lists: { u_fires: fires, u_moves: moves, u_levels: levels } };
};

export { fireLists };
