/* @layer renderer-hud @kind logic */
import { arrowTypeOf, clampGearTier, maxGearTier } from '@rotp/game-data';
import { NOT_OWNED } from './gear-tiers-of.constants';
import type { GearLadder, GearTiers, MenuGame } from './menu-data.type';

const wornTier = (kind: GearLadder['kind'], { equipment, inventory }: MenuGame): number => {
  if (kind === 'bow') return arrowTypeOf(inventory.items[0] ?? 0);
  const { sword, shield, armor: mail, gloves } = equipment;
  const saved = { sword, shield, mail, gloves, boomerang: inventory.items[1] ?? 0 }[kind];
  return saved > maxGearTier(kind) ? 0 : saved;
};

const gearTiersOf = (kind: GearLadder['kind'], game: MenuGame): GearTiers => {
  const worn = wornTier(kind, game);
  if (worn === NOT_OWNED) return { worn, owned: NOT_OWNED };
  return { worn, owned: Math.max(worn, clampGearTier(kind, game.ownedMax[kind])) };
};

export { gearTiersOf };
