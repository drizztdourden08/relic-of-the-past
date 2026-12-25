/* @layer shared-game @kind types */
import type { Lines } from '../../receipt-texts/receipt-texts.type';

interface HintTexts {
  place: Lines;
  pair: Lines;
  item: Lines;
  sign: Readonly<Record<'on' | 'full', Lines>>;
  fillers: readonly Lines[];
}

export type { HintTexts };
