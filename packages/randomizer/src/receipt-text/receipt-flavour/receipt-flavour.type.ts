/* @layer shared-game @kind types */
import type { ReceiptCount } from '../receipt-counts';
import type { FlavourTexts, Lines } from '../receipt-texts/receipt-texts.type';
import type { ReceiptVoice } from '../receipt-voice';

type FlavourKey = keyof FlavourTexts;

type FlavourMoment = 'first' | 'plain' | 'last';

type FlavourLines = Partial<Record<FlavourMoment, Lines>> & { plain: Lines };

interface FlavourParams {
  key: FlavourKey;
  label: string;
  source: string;
  count?: ReceiptCount;
  voice?: ReceiptVoice;
}

export type { FlavourKey, FlavourLines, FlavourMoment, FlavourParams };
