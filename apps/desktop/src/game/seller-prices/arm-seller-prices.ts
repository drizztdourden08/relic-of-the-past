/* @layer bridge-wasm @kind logic */
import { getModule } from '@rotp/game-core';
import { BOTTLE_MERCHANT, KING_ZORA } from '@rotp/randomizer';
import type { SellerTermsView } from '@rotp/randomizer';
import { logSeedSecret } from '@app/game/race/log-seed-secret';
import { setSeedTableActive } from '../item-power';
import { NO_PRICE } from './arm-seller-prices.constants';

const armSellerPrices = (sellers: SellerTermsView | undefined): void => {
  const mod = getModule();
  if (!mod) return;
  const prices = [KING_ZORA, BOTTLE_MERCHANT].map(({ location }) => sellers?.[location]?.price ?? NO_PRICE);
  mod.ccall('WasmSetSellerPrices', null, ['number', 'number'], prices);
  setSeedTableActive('sellers', prices.some((price) => price !== NO_PRICE));
  if (sellers !== undefined) logSeedSecret(`[Randomizer] Seller prices armed: ${prices.join(', ')}`);
};

export { armSellerPrices };
