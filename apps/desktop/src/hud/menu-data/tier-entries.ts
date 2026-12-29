/* @layer renderer-hud @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { gearTierCells } from '@rotp/game-data';
import type { HudMenuEntry } from '@rotp/hud';
import { amountOf } from './amount-of';
import { buildEntry } from './build-entry';
import { flag } from './flag';
import { gearTiersOf } from './gear-tiers-of';
import { BOW_ITEM } from './menu-data.constants';
import { ownsTier } from './owns-tier';
import { slotOf } from './slot-of';
import type { GearLadder, MenuSource } from './menu-data.type';

const AT_SMITHS = { missing: msg('hud-items:rule.at-smiths') };

const tierEntries = ({ kind, list, entry, firstTier }: GearLadder, { game, i18n }: MenuSource): HudMenuEntry[] => {
  const { worn, owned } = gearTiersOf(kind, game);
  const away = kind === 'sword' && game.equipment.swordAtSmiths ? AT_SMITHS : {};
  return gearTierCells(kind, owned).filter(({ tier }) => tier >= firstTier).map(({ tier, sprite }) => {
    const id = `${entry}-${tier}`;
    const has = ownsTier(kind, { tier, owned }, game.inventory.shared);
    return buildEntry({
      id, i18n, picture: sprite, ...away,
      numbers: {
        owned: flag(has), worn: flag(tier === worn), tier: tier - firstTier + 1, slot: slotOf(game, list, id),
        ...(kind === 'bow' ? amountOf(game, BOW_ITEM, has) : {}),
      },
    });
  });
};

export { tierEntries };
