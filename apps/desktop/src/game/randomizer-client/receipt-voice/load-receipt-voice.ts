/* @layer bridge-wasm @kind logic */
import { drawsJapaneseText } from '@rotp/asset-extraction';
import { receiptVoiceOf } from '@rotp/randomizer';
import { log } from '../../../log-bus';
import { ENGLISH } from './receipt-voice.constants';
import { receiptLanguageInUse } from './receipt-language-in-use';
import { receiptVoiceState } from './receipt-voice-state';
import { recordNamesOf } from './record-names-of';
import type { ReceiptVoice } from '@rotp/randomizer';

const voiceInUse = async (tag: string): Promise<ReceiptVoice | undefined> => {
  try {
    const language = await receiptLanguageInUse();
    if (language === ENGLISH) return undefined;
    const nameOf = await recordNamesOf(language);
    log.randomizer(`${tag} Receipt text: lines written in "${language}"`);
    return receiptVoiceOf(language, { nameOf, draws: drawsJapaneseText });
  } catch (error) {
    log.randomizer(`${tag} Receipt text: English lines in use, ${String(error)}`, 'warn');
    return undefined;
  }
};

const loadReceiptVoice = async (tag: string): Promise<ReceiptVoice | undefined> => {
  receiptVoiceState.current = await voiceInUse(tag);
  return receiptVoiceState.current;
};

export { loadReceiptVoice };
