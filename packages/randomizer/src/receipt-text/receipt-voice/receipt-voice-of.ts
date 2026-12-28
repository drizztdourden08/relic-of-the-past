/* @layer shared-game @kind logic */
import { RECEIPT_TEXTS } from '../receipt-texts/receipt-texts.constants';
import { spellForJapaneseFont } from '../japanese-spelling';
import { ENGLISH_VOICE } from './english-voice.constants';
import type { ReceiptLanguage } from '../receipt-texts/receipt-language.type';
import type { ReceiptVoice, VoiceSources } from './receipt-voice.type';

const receiptVoiceOf = (language: ReceiptLanguage, sources: VoiceSources): ReceiptVoice => {
  const { nameOf, draws } = sources;
  if (language === 'en') return { ...ENGLISH_VOICE, renamed: nameOf };
  const texts = RECEIPT_TEXTS[language];
  if (language !== 'ja') return { language, texts, nameOf };
  const spelledNameOf = (recordId: string): string | undefined => {
    const name = nameOf(recordId);
    return name === undefined ? undefined : spellForJapaneseFont(name);
  };
  return { language, texts, nameOf: spelledNameOf, draws, spell: spellForJapaneseFont };
};

export { receiptVoiceOf };
