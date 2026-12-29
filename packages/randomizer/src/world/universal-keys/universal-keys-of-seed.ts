/* @layer shared-game @kind logic */
import { createRng } from '../../rng';
import { itemAt } from '../../checked-access';
import { WALLET } from '../capacity/capacity-family';
import { parseCapacityProfile } from '../capacity/capacity-profile-from-snapshot';
import { startTierOf } from '../capacity/family-plan';
import { drawRange, settingOfValues } from '../setting-pattern';
import { startOfGame } from '../start-of-game';
import { isUniversalKeys } from './is-universal-keys';
import { FIRST_SHOP, KEY_SHOP_IDS } from './key-shops.constants';
import { UNIVERSAL_KEY_BLOCK } from './universal-key-block.constants';
import type { PartialOptionValues } from '../options.type';
import type { UniversalKeys } from './universal-keys.type';

const firstWalletOf = (values: PartialOptionValues): number =>
  itemAt(WALLET.ladder, startTierOf(WALLET, parseCapacityProfile(values).profile.wallet));

const universalKeysOfSeed = (seed: string, values: PartialOptionValues): UniversalKeys | undefined => {
  if (!isUniversalKeys(values)) return undefined;
  const { found, shops, price } = settingOfValues(UNIVERSAL_KEY_BLOCK, values).common;
  const { step } = UNIVERSAL_KEY_BLOCK.common?.price ?? {};
  const mustSell = startOfGame(values).openStart ? undefined : FIRST_SHOP;
  const open = KEY_SHOP_IDS.filter((id) => shops.length === 0 || shops.includes(id) || id === mustSell);
  return {
    found: drawRange(createRng(`${seed}:universal-keys`), found),
    shelves: open.map((shop) => {
      const drawn = drawRange(createRng(`${seed}:key-shelf:${shop}`), price, step);
      return { shop, price: shop === mustSell ? Math.min(drawn, firstWalletOf(values)) : drawn };
    }),
  };
};

export { universalKeysOfSeed };
