/* @layer renderer-hooks @kind logic */
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { pondPlanOf, CAPACITY_POND, POND_MAX_ITEMS, POND_MAX_THROWS, POND_PRICE_LADDER, VANILLA_POND_CEILINGS, pondCeilingRungOf, NO_POND_DEMANDS } from '@rotp/randomizer';
import { POND_NAMES } from '../option-labels';
import { pondAskModelOf } from '../pond-ask-rows';
import { pondChargesOf, pondPreviewOf, pondWalletNoteOf } from '../pond-preview';
import type { PondDemandView, PondCeilings, PondInstance, PondSetting } from '@rotp/randomizer';
import type { PondRowModel } from '@app/compounds/WishingPondRow';
import { curveOptionsOf, FREE_PRICE_LABEL, MODE_LABELS } from './pond-row-model.constants';
import { stateOfSetting } from './state-of-setting';

const pondRowModelOf = (
  setting: PondSetting,
  scope: { ceilings?: PondCeilings; pond?: PondInstance; demands?: PondDemandView },
  text: (text: Text) => string,
): PondRowModel => {
  const { ceilings = VANILLA_POND_CEILINGS, pond = CAPACITY_POND, demands = NO_POND_DEMANDS } = scope;
  const plan = pondPlanOf(setting, pond);
  const state = stateOfSetting(setting);
  const charges = pondChargesOf(plan, demands);
  const stops = POND_PRICE_LADDER.map((price) => (price === 0 ? text(FREE_PRICE_LABEL) : String(price)))
    .slice(0, pondCeilingRungOf(ceilings.rupees) + 1);
  return {
    label: text(POND_NAMES[pond.id]),
    modeLabel: text(MODE_LABELS[setting.mode]),
    state,
    stops,
    askModel: pondAskModelOf({
      ask: state.ask, priceStops: stops, priceRange: state.range, hasLadder: setting.mode === 'custom', ceilings,
    }),
    curveOptions: curveOptionsOf(text),
    maxThrows: Math.min(POND_MAX_THROWS, POND_PRICE_LADDER.length),
    maxItems: Math.min(POND_MAX_ITEMS, Math.max(1, plan.throws.length || POND_MAX_ITEMS)),
    hasPrices: setting.mode === 'custom',
    offersItems: setting.mode !== 'capacity',
    preview: pondPreviewOf(setting, plan, charges, text),
    walletNote: pondWalletNoteOf(plan, charges, text),
  };
};

export { pondRowModelOf };
