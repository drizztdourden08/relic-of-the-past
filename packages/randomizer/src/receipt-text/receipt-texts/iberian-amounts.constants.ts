/* @layer shared-game @kind data */
import type { TranslatedTexts } from './receipt-texts.type';

const IBERIAN_AMOUNTS: Omit<TranslatedTexts['demand']['amounts'], 'hearts'> = {
  rupees: { one: '{count} rupia', other: '{count} rupias' },
  arrows: { one: '{count} flecha', other: '{count} flechas' },
  bombs: { one: '{count} bomba', other: '{count} bombas' },
};

export { IBERIAN_AMOUNTS };
