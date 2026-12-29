/* @layer shared-game @kind types */
import type { Lines } from '../../receipt-texts/receipt-texts.type';
import type { Speech } from '../../spoken-line';

interface OwnerTexts {
  owned: string;
  ownedAlone: string;
  far: Lines | Speech;
  farGiver: Lines | Speech;
  farAlone: Lines;
}

interface HintTexts extends OwnerTexts {
  place: Lines;
  giver: Lines;
  pair: Lines;
  item: Lines;
  hidden: OwnerTexts;
  sign: Readonly<Record<'on' | 'full', Lines>>;
  fillers: readonly Lines[];
}

export type { HintTexts };
