/* @layer package @kind constants */
import type { FoundRange } from '../rules/hide-rules.type';
import { TILE_PX } from './found.constants';

const REACH_PX: Readonly<Record<FoundRange, (tiles: number) => number>> = {
  screen: () => Infinity,
  near: (tiles) => tiles * TILE_PX,
  touch: () => TILE_PX,
};

export { REACH_PX };
