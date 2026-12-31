/* @layer shared-game @kind types */
import type { PluralForms } from '../receipt-texts/receipt-texts.type';

interface MinigameTexts {
  chests: PluralForms;
  shots: PluralForms;
  chest: string;
  digging: string;
  archery: string;
  ball: string;
  pots: string;
  wins: PluralForms;
  cost: string;
  show: string;
  free: string;
  prompt: string;
  yes: string;
  no: string;
  begin: string;
}

export type { MinigameTexts };
