/* @layer shared-game @kind types */
import type { Lines } from '../../receipt-texts/receipt-texts.type';

interface OwnerTexts {
  owned: string;
  ownedAlone: string;
  far: Lines;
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
