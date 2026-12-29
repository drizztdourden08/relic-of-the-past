/* @layer shared-game @kind types */
import type { Lines } from '../../receipt-texts/receipt-texts.type';
import type { Speech } from '../../spoken-line';

interface HintTexts {
  place: Lines;
  giver: Lines;
  pair: Lines;
  item: Lines;
  owned: string;
  ownedAlone: string;
  far: Lines | Speech;
  farGiver: Lines | Speech;
  farAlone: Lines;
  sign: Readonly<Record<'on' | 'full', Lines>>;
  fillers: readonly Lines[];
}

export type { HintTexts };
