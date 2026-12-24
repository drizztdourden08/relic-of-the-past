/* @layer renderer-components @kind hook */
import { useCallback } from 'react';
import { fillWords } from '@rotp/hud';
import { useHudWords } from '@app/hooks/useHudWords';
import { NO_SCOPE } from './words-text.constants';
import type { HudWords } from '@rotp/hud';

const useSayWords = (): (words: HudWords) => string => {
  const reader = useHudWords();
  return useCallback((words: HudWords) => fillWords(words, NO_SCOPE, reader), [reader]);
};

export { useSayWords };
