/* @layer renderer-hud @kind logic */
import type { GearLadderKind } from '@rotp/game-data';
import { gearTiersOf } from './gear-tiers-of';
import { GEAR_LADDERS } from './menu-data.constants';
import type { MenuGame } from './menu-data.type';

interface WearChoice {
  list: string;
  entry: string;
  on: boolean;
}

const nextTier = (kind: GearLadderKind, game: MenuGame): number => {
  const { worn, owned } = gearTiersOf(kind, game);
  return worn < owned ? worn + 1 : 0;
};

const wearTarget = ({ list, entry, on }: WearChoice, game: MenuGame): { kind: GearLadderKind; tier: number } | null => {
  const ladder = GEAR_LADDERS.find((one) => one.list === list || (list === 'gear' && one.entry === entry));
  if (!ladder) return null;
  const { kind } = ladder;
  if (list === 'gear') return { kind, tier: nextTier(kind, game) };
  if (on) return { kind, tier: Number(entry.slice(ladder.entry.length + 1)) };
  return kind === 'bow' ? null : { kind, tier: 0 };
};

export { wearTarget };
