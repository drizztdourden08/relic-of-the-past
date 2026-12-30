/* @layer shared-game @kind logic */
import { RECEIPT_TEXTS } from '../receipt-texts/receipt-texts.constants';
import { spellForJapaneseFont } from '../japanese-spelling';
import { ENGLISH_VOICE } from './english-voice.constants';
import type { ReceiptLanguage } from '../receipt-texts/receipt-language.type';
import type { ReceiptVoice, RecordNameOf, VoiceSources } from './receipt-voice.type';

const receiptVoiceOf = (language: ReceiptLanguage, sources: VoiceSources): ReceiptVoice => {
  const { nameOf, renamed, ownPlace, draws } = sources;
  if (language === 'en') return { ...ENGLISH_VOICE, renamed, shown: nameOf, ownPlace };
  const texts = RECEIPT_TEXTS[language];
  const shownNameOf = (recordId: string): string | undefined => renamed?.(recordId) ?? nameOf(recordId);
  if (language !== 'ja') return { language, texts, nameOf: shownNameOf, ownPlace };
  const spelled = (read: RecordNameOf): RecordNameOf => (recordId) => {
    const name = read(recordId);
    return name === undefined ? undefined : spellForJapaneseFont(name);
  };
  return {
    language, texts, nameOf: spelled(shownNameOf), ownPlace: ownPlace && spelled(ownPlace), draws, spell: spellForJapaneseFont,
  };
};

export { receiptVoiceOf };
