/* @layer shared-game @kind logic */
import { blockedContentsOfValues } from '../potion-price';
import { blockedCurrenciesOfValues } from '../shops/shop-price-currency-rule';
import { demandKindsOf } from './demand-kinds-of';
import { POND_INSTANCES } from './pond-instances';
import type { OptionValues } from '../options.type';
import type { PondAskSetting } from './pond-ask.type';
import type { PondProfiles } from './pond-profiles.type';
import type { PondRefusals } from './pond.type';

const payableAskOf = (ask: PondAskSetting, { arrows, contents }: PondRefusals): PondAskSetting => {
  const payable = {
    ...ask,
    arrows: { ...ask.arrows, enabled: ask.arrows.enabled && !arrows },
    bottle: { ...ask.bottle, contents: ask.bottle.contents.filter((content) => !contents.has(content)) },
  };
  if (ask.item.enabled || demandKindsOf(payable, []).length > 0) return payable;
  return { ...payable, rupees: { ...ask.rupees, enabled: true } };
};

const payablePondsOf = (ponds: PondProfiles, values: OptionValues): PondProfiles => {
  const refusals = {
    arrows: blockedCurrenciesOfValues(values).includes('arrows'), contents: new Set(blockedContentsOfValues(values)),
  };
  if (!refusals.arrows && refusals.contents.size === 0) return ponds;
  const payable = { ...ponds };
  for (const { id } of POND_INSTANCES) {
    const setting = ponds[id];
    if (setting.mode !== 'capacity' && setting.ask !== undefined) payable[id] = { ...setting, ask: payableAskOf(setting.ask, refusals) };
  }
  return payable;
};

export { payablePondsOf };
