/* @layer package @kind logic */
import { STILL_PX, TILE_PX } from '../found/found.constants';
import { REACH_PX } from '../found/reach.constants';
import type { HideRules } from '../rules/hide-rules.type';
import type { SetupOption } from './lobby-row.type';

const seekOptionsOf = ({ found: { range, tiles }, hiderMoves, seekersSeeEachOther }: HideRules): SetupOption[] => {
  const mayMove = hiderMoves !== 'still';
  const reach = REACH_PX[range](tiles) + (mayMove ? TILE_PX : STILL_PX);
  return [
    { name: 'placeMode', value: 'seal' },
    { name: 'hidersSeeSeekers', value: true },
    { name: 'seekersSeeSeekers', value: seekersSeeEachOther },
    ...(mayMove ? [{ name: 'hiderMoves', value: true }] : []),
    ...(Number.isFinite(reach) ? [{ name: 'findRange', value: reach }] : []),
  ];
};

export { seekOptionsOf };
