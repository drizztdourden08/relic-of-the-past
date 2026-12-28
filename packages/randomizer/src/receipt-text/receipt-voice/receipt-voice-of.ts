/* @layer shared-game @kind logic */
import { RECEIPT_TEXTS } from '../receipt-texts/receipt-texts.constants';
import { spellForJapaneseFont } from '../japanese-spelling';
import { ENGLISH_VOICE } from './english-voice.constants';
import type { ReceiptLanguage } from '../receipt-texts/receipt-language.type';
import type { ReceiptVoice, VoiceSources } from './receipt-voice.type';

const receiptVoiceOf = (language: ReceiptLanguage, sources: VoiceSources): ReceiptVoice => {
  const { nameOf, renamed, draws } = sources;
  if (language === 'en') return renamed === undefined ? ENGLISH_VOICE : { ...ENGLISH_VOICE, renamed };
  const texts = RECEIPT_TEXTS[language];
  const shownNameOf = (recordId: string): string | undefined => renamed?.(recordId) ?? nameOf(recordId);
  if (language !== 'ja') return { language, texts, nameOf: shownNameOf };
  const spelledNameOf = (recordId: string): string | undefined => {
    const name = shownNameOf(recordId);
    return name === undefined ? undefined : spellForJapaneseFont(name);
  };
  return { language, texts, nameOf: spelledNameOf, draws, spell: spellForJapaneseFont };
};

export { receiptVoiceOf };
