/* @layer bridge-wasm @kind logic */
import { AIRBORNE_SPRITES } from '../../shadow-casting/core-frame/core-frame.constants';
import type { Mover } from '../../seasons/season-movers';
import { DEPTH, GAITS, SPRITE_KIND, THROWN_KIND } from './snow-field.constants';
import type { Body, Gait } from './snow-field.type';

const gaitOf = (key: string): Gait => {
  const [kind, id] = key.split('-').map(Number);
  if (kind === THROWN_KIND) return 'still';
  if (kind !== SPRITE_KIND || id === undefined) return 'steps';
  return AIRBORNE_SPRITES.has(id) ? 'fly' : GAITS.get(id) ?? 'steps';
};

const asBody = ({ halfWidth, ...mover }: Mover): Body =>
  ({ ...mover, halfWidth, halfDepth: Math.min(DEPTH.most, Math.max(DEPTH.least, (halfWidth + DEPTH.rim) / 2)), gait: gaitOf(mover.key) });

const asBodies = (movers: readonly Mover[], home: readonly [x: number, y: number]): Body[] =>
  movers.map((mover) => asBody({ ...mover, x: mover.x - home[0], y: mover.y - home[1] }));

export { asBodies };
