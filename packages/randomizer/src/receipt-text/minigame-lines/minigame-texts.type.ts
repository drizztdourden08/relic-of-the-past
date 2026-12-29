/* @layer shared-game @kind types */
import type { PluralForms } from '../receipt-texts/receipt-texts.type';

interface MinigameTexts {
  chests: PluralForms;
  shots: PluralForms;
  /** What a round gives, with {chests}, {seconds} or {shots}. */
  chest: string;
  digging: string;
  archery: string;
  ball: string;
  pots: string;
  /** What it costs. */
  cost: string;
  show: string;
  free: string;
  prompt: string;
  yes: string;
  no: string;
  /** Said once the round is paid for. */
  begin: string;
}

export type { MinigameTexts };
