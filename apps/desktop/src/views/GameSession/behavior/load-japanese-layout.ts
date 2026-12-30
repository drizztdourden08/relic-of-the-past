/* @layer renderer-appshell @kind logic */
import type { ScreenPayload } from '@rotp/asset-extraction';
import { GAME_ROM_LANGUAGE } from '@rotp/asset-extraction';
import { setJapaneseLayout } from '@rotp/game-core';
import { compileJapaneseLayout } from '@rotp/languages';
import { getPlayedLanguageSet } from '@app/storage/languages-store';
import { japaneseLayoutSource } from './japanese-layout-source';

const loadJapaneseLayout = async (screens: ScreenPayload | undefined, isJapanese: boolean): Promise<void> => {
  const source = japaneseLayoutSource.now;
  if (!source) {
    setJapaneseLayout({ set: [], english: [] });
    return;
  }
  const english = await getPlayedLanguageSet(GAME_ROM_LANGUAGE);
  setJapaneseLayout({
    set: isJapanese ? [] : compileJapaneseLayout(source, screens),
    english: compileJapaneseLayout(source, english?.screens),
  });
};

export { loadJapaneseLayout };
