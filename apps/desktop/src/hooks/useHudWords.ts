/* @layer renderer-hud @kind hook */
import { useMemo } from 'react';
import { isMessageKey } from '@drizztdourden08/brock-core/i18n';
import { useLocale, useText } from '@drizztdourden08/brock-react';
import type { HudWordsReader } from '@rotp/hud';

const useHudWords = (): HudWordsReader => {
  const text = useText();
  const { locale } = useLocale();
  return useMemo(
    () => ({ language: locale, say: (key) => (isMessageKey(key) ? text({ key }) : '') }),
    [locale, text],
  );
};

export { useHudWords };
