/* @layer bridge-wasm @kind logic */
import { activeLanguageCode, activeTextLang, coreTakesLetters, getModule } from '@rotp/game-core';
import { resolveGameTag } from '@app/shell/game-locale';
import { ENGLISH, JAPANESE, LATIN_LANGUAGES } from './receipt-voice.constants';
import type { ReceiptLanguage } from '@rotp/randomizer';

const receiptLanguageInUse = async (): Promise<ReceiptLanguage> => {
  const mod = getModule();
  if (mod === null) return ENGLISH;
  if (activeTextLang() === JAPANESE) return JAPANESE;
  if (!coreTakesLetters(mod)) return ENGLISH;
  const tag = await resolveGameTag(activeLanguageCode());
  return LATIN_LANGUAGES.find((language) => language === tag) ?? ENGLISH;
};

export { receiptLanguageInUse };
