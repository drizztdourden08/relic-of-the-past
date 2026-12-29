/* @layer shared-game @kind types */
import type { Lines } from '../receipt-texts/receipt-texts.type';

type Speech = readonly Lines[];

interface Question {
  ask: Lines;
  prompt: Lines;
  yes: string;
  no: string;
}

export type { Question, Speech };
