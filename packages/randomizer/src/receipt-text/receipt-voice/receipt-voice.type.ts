/* @layer shared-game @kind types */
import type { ReceiptLanguage } from '../receipt-texts/receipt-language.type';
import type { ReceiptTexts } from '../receipt-texts/receipt-texts.type';

type RecordNameOf = (recordId: string) => string | undefined;

type DrawsText = (text: string) => boolean;

interface VoiceSources {
  nameOf: RecordNameOf;
  renamed?: RecordNameOf;
  ownPlace?: RecordNameOf;
  draws?: DrawsText;
}

interface ReceiptVoice {
  language: ReceiptLanguage;
  texts: ReceiptTexts;
  nameOf?: RecordNameOf;
  renamed?: RecordNameOf;
  shown?: RecordNameOf;
  ownPlace?: RecordNameOf;
  draws?: DrawsText;
  spell?: (text: string) => string;
}

export type { ReceiptVoice, RecordNameOf, VoiceSources };
