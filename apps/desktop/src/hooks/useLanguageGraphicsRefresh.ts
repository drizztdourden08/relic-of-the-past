/* @layer renderer-lib @kind hook */
import { useEffect } from 'react';
import { useProfiles } from '@drizztdourden08/brock-react';
import { playedLanguage } from '@app/profiles/played-language';
import { getLanguageSet } from '../storage/languages-store';
import { NO_LANGUAGE_GRAPHICS, languageAvailabilityOf, useLanguageGraphicsStore } from '../stores/language-graphics-store';

const useLanguageGraphicsRefresh = (): void => {
  const { active } = useProfiles();
  const language = active ? playedLanguage(active.language) : null;
  useEffect(() => {
    let cancelled = false;
    const { setAvailability } = useLanguageGraphicsStore.getState();
    if (language === null) { setAvailability(NO_LANGUAGE_GRAPHICS); return undefined; }
    getLanguageSet(language)
      .then((set) => { if (!cancelled) setAvailability(languageAvailabilityOf(set)); })
      .catch(() => { if (!cancelled) setAvailability(NO_LANGUAGE_GRAPHICS); });
    return () => { cancelled = true; };
  }, [language]);
};

export { useLanguageGraphicsRefresh };
