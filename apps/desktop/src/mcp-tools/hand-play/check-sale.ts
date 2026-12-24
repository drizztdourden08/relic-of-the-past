/* @layer renderer-app @kind logic */
import type { DevCore } from '@rotp/game-core';
import type { CheckRecord } from '@rotp/game-data';
import { getSessionState } from '@app/game/randomizer-client';
import type { CheckSale } from './check-sale.type';
import { pondAsk } from './pond-ask';
import { shopOffer } from './shop-offer';

const checkSale = (core: DevCore, check: CheckRecord): CheckSale => {
  if (check.kind === 'shop-slot') return { shop: shopOffer(core, check, getSessionState().placement) };
  return check.kind === 'pond-slot' ? { pond: pondAsk(check, getSessionState().placement) } : {};
};

export { checkSale };
