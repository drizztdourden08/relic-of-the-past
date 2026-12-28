/* @layer shared-game @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { CURVE_LABELS } from '../capacity/curves/curve-ids.constants';
import { POND_PRICE_LADDER } from '../pond/pond-ladder.constants';
import type { OptionChoice } from '../options.type';

const POND_MODE_CHOICES: readonly OptionChoice[] = [
  { value: 'capacity', sourceValue: 0, label: msg('randomizer-rotp:pondMode.capacity') },
  { value: 'vanilla-cost', sourceValue: 1, label: msg('randomizer-rotp:pondMode.vanillaCost') },
  { value: 'custom', sourceValue: 2, label: msg('randomizer-rotp:pondMode.custom') },
];

const POND_CURVE_CHOICES: readonly OptionChoice[] = (
  ['equal', 'front', 'ramp', 'reverse-fib', 'geometric', 'free'] as const
).map((curve, index) => ({ value: curve, sourceValue: index, label: CURVE_LABELS[curve] }));

const POND_PRICE_CHOICES: readonly OptionChoice[] = POND_PRICE_LADDER.map((value) => ({
  value: String(value),
  sourceValue: value,
  label: value === 0 ? msg('randomizer-world:choice.free') : msg('randomizer-world:choice.rupees', { count: value }),
}));

export { POND_CURVE_CHOICES, POND_MODE_CHOICES, POND_PRICE_CHOICES };
