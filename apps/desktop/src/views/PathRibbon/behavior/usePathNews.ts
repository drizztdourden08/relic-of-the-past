/* @layer renderer-components @kind hook */
import { useEffect, useState } from 'react';
import { dungeonForPalaceIndex } from '@rotp/game-data';
import { placeName } from '@app/game/record-text';
import { NEWS_SECONDS, SECOND_MS } from '@app/path-guide';
import { inGameLanguage } from '@app/shell/game-locale';
import { usePathGuideStore } from '@app/stores/path-guide-store';
import type { PathNewsRead } from '../PathRibbon.type';

const palaceNameOf = (palace: number | null): string => {
  const dungeon = palace === null ? undefined : dungeonForPalaceIndex(palace);
  return dungeon ? inGameLanguage(() => placeName(dungeon)) : '';
};

const usePathNews = (): PathNewsRead => {
  const { news, screens, palace, trick, landing, hiddenBy, step, hasWay, asked, target, tricks } = usePathGuideStore();
  const [isFresh, setFresh] = useState(false);

  useEffect(() => {
    setFresh(true);
    const timer = setTimeout(() => setFresh(false), NEWS_SECONDS * SECOND_MS);
    return () => clearTimeout(timer);
  }, [news, asked, target]);

  const stays = isFresh || (target !== null && !hasWay);
  const shown = news === 'step' && !stays ? 'shown' : news;
  return { news: shown, tricks, screens, place: palaceNameOf(palace), trick, landing, hiddenBy, step, hasWay, stays };
};

export { usePathNews };
