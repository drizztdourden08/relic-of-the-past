/* @layer bridge-wasm @kind logic */
import type { EntitySpot } from '../../entity-light-types';
import type { LightPart } from '../light-parts';

const isAsked = ({ rows, tiles }: EntitySpot, part: LightPart): boolean =>
  (rows.length === 0 || rows.includes(part.row)) && (tiles.length === 0 || tiles.some(([first, last]) => part.tile >= first && part.tile <= last));

export { isAsked };
