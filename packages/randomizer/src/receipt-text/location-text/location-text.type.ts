/* @layer shared-game @kind types */
import type { NameTexts } from '../receipt-texts/receipt-texts.type';
import type { RecordNameOf } from '../receipt-voice';

interface NamedVoice {
  names: NameTexts;
  nameOf: RecordNameOf;
}

export type { NamedVoice };
