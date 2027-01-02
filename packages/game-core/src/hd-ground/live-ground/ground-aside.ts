/* @layer bridge-wasm @kind logic */
import { copyTiles } from '../../land-builder/copy-tiles';
import { kindsInSteps } from '../ground-kinds';
import type { GroundKinds } from '../ground-kinds';
import { createPairs } from '../ground-surfaces';
import { roomInSteps } from '../room-floors';
import { askGround } from './ask-ground';
import { STEP_BUDGET_MS } from './live-ground.constants';
import type { ComingGround, GroundOrder, GroundSlip } from './live-ground.type';

const groundOf = ({ surface, ...ground }: GroundSlip): GroundKinds => ({ ...ground, surface: { ...surface, pairs: createPairs(surface.pairs) } });

const inTurns = ({ tiles, parts, isRoom }: Omit<GroundOrder, 'project'>): ComingGround['next'] => {
  const next = isRoom ? roomInSteps(tiles, parts) : kindsInSteps(tiles, parts);
  return () => {
    const end = performance.now() + STEP_BUDGET_MS;
    let ground = next();
    while (!ground && performance.now() < end) ground = next();
    return ground;
  };
};

const groundAside = ({ tiles, ...rest }: Omit<GroundOrder, 'project'>): ComingGround['next'] => {
  const order = { ...rest, tiles: copyTiles(tiles) };
  if (typeof Worker === 'undefined') return inTurns(order);
  const now: { next: ComingGround['next'] } = { next: () => null };
  void askGround({ ...order, project: null }).then((made) => {
    const ground = made && groundOf(made);
    now.next = ground ? () => ground : inTurns(order);
  });
  return () => now.next();
};

export { groundAside };
