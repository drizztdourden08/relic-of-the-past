/* @layer shared-game @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Message } from '@drizztdourden08/brock-core/i18n';
import { optionText } from '../options/option-text';
import { pondPlanOf } from '../pond/pond-plan';
import { POND_VANILLA_PRICE } from '../pond/pond-ladder.constants';
import { POND_FED_FAMILIES } from './capacity-pond.constants';
import type { CapacityProfile } from '../capacity/capacity-profile.type';
import type { PondPlan, PondSetting } from '../pond/pond-profile.type';
import type { CapacityPondSelection } from './capacity-pond-rule.type';

const throwsLine = (plan: PondPlan): Message => {
  const prices = plan.throws.map((entry) => entry.price);
  const throws = prices.length;
  const low = Math.min(...prices);
  const high = Math.max(...prices);
  return low === high
    ? msg('randomizer-world:pond.status.flat-price', { throws, price: low })
    : msg('randomizer-world:pond.status.price-range', { throws, low, high });
};

const nativeLine = (capacity: CapacityProfile): Message => {
  const price = POND_VANILLA_PRICE;
  return POND_FED_FAMILIES.every((family) => capacity[family].mode === 'vanilla')
    ? msg('randomizer-world:pond.status.native', { price })
    : msg('randomizer-world:pond.status.native-mixed', { price });
};

const sellingLines = (pond: PondSetting, capacity: CapacityProfile): readonly Message[] => {
  if (pond.mode === 'capacity') return [nativeLine(capacity)];
  const plan = pondPlanOf(pond);
  return [
    throwsLine(plan),
    msg('randomizer-world:pond.status.prizes', { prizes: plan.locations.length }),
    msg('randomizer-world:pond.status.total', { total: plan.totalPrice }),
  ];
};

const familiesLine = ({ enabled, capacity, retroBow }: CapacityPondSelection): Message => {
  if (!enabled) return msg('randomizer-world:pond.status.off');
  const bombs = capacity.explosives.mode === 'vanilla';
  if (retroBow) return bombs ? msg('randomizer-world:pond.status.retro-pond') : msg('randomizer-world:pond.status.retro-seed');
  const arrows = capacity.projectiles.mode === 'vanilla';
  if (bombs) return arrows ? msg('randomizer-world:pond.status.both-pond') : msg('randomizer-world:pond.status.bombs-pond');
  return arrows ? msg('randomizer-world:pond.status.arrows-pond') : msg('randomizer-world:pond.status.both-seed');
};

const pondStatusOf = (selection: CapacityPondSelection): readonly string[] => [
  sellingLines(selection.pond, selection.capacity).map((line) => optionText(line)).join(' '),
  optionText(familiesLine(selection)),
];

export { pondStatusOf };
