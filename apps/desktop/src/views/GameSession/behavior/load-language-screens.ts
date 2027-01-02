/* @layer renderer-appshell @kind logic */
import { setLanguageScreens } from '@rotp/game-core';
import { compileScreens, livesUsedTables, screensWithNames } from '@rotp/languages';
import type { PackNames } from '@rotp/languages';
import { log } from '@app/log-bus';
import { playedLanguage } from '@app/profiles/played-language';
import { getPlayedLanguageSet } from '@app/storage/languages-store';
import { useFileSelectStore } from '@app/stores/file-select-store';
import { loadJapaneseLayout } from './load-japanese-layout';
import { NO_LANGUAGE_GRAPHICS, languageAvailabilityOf, useLanguageGraphicsStore } from '@app/stores/language-graphics-store';

const loadLanguageScreens = async (chosen: string | undefined, namePacks: PackNames[] = []): Promise<void> => {
  const { setAvailability } = useLanguageGraphicsStore.getState();
  const language = playedLanguage(chosen);
  useFileSelectStore.getState().setLanguage(language);
  try {
    const set = await getPlayedLanguageSet(language);
    if (set && !set.screens) log.app(`[LanguageScreens] "${language}" carries no screens: the file select, menus and HUD keep the US ones until its ROM is imported again`, 'warn');
    const screens = set ? screensWithNames(set, namePacks) : undefined;
    setLanguageScreens([...compileScreens(screens), ...(set ? livesUsedTables(set) : [])]);
    await loadJapaneseLayout(screens, set?.script === 'japanese');
    setAvailability(languageAvailabilityOf(set));
  } catch (err) {
    log.error(`[LanguageScreens] Failed to read the screens of "${language}": ${err instanceof Error ? err.message : err}`);
    setLanguageScreens([]);
    setAvailability(NO_LANGUAGE_GRAPHICS);
  }
};

export { loadLanguageScreens };
