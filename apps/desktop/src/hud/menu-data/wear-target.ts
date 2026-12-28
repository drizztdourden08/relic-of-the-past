/* @layer renderer-hud @kind logic */
import type { HeldLadderKind } from '@rotp/game-data';
import { gearTiersOf } from './gear-tiers-of';
import { GEAR_LADDERS } from './menu-data.constants';
import type { GearLadder, MenuGame } from './menu-data.type';
import type { WearChoice } from './wear-target.type';

const nextTier = ({ kind, firstTier, takesOff }: GearLadder, game: MenuGame): number => {
  const { worn, owned } = gearTiersOf(kind, game);
  if (worn < owned) return worn + 1;
  return takesOff ? 0 : firstTier;
};

const wearTarget = ({ list, entry, on }: WearChoice, game: MenuGame): { kind: HeldLadderKind; tier: number } | null => {
  const ladder = GEAR_LADDERS.find((one) => one.list === list || (list === 'gear' && one.kind === entry));
  if (!ladder) return null;
  const { kind, takesOff } = ladder;
  if (list === 'gear') return { kind, tier: nextTier(ladder, game) };
  if (on) return { kind, tier: Number(entry.slice(ladder.entry.length + 1)) };
  return takesOff ? { kind, tier: 0 } : null;
};

export { wearTarget };
