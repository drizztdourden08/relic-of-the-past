/* @layer shared-game @kind types */
import type { Lines } from '../../receipt-texts/receipt-texts.type';

interface HintTexts {
  place: Lines;
  giver: Lines;
  pair: Lines;
  item: Lines;
  owned: string;
  ownedAlone: string;
  far: Lines;
  farAlone: Lines;
  sign: Readonly<Record<'on' | 'full', Lines>>;
  fillers: readonly Lines[];
}

export type { HintTexts };
