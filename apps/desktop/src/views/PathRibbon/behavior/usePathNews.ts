/* @layer renderer-components @kind hook */
import { useEffect, useState } from 'react';
import { dungeonForPalaceIndex } from '@rotp/game-data';
import { placeName } from '@app/game/record-text';
import { NEWS_SECONDS, SECOND_MS } from '@app/path-guide';
import { inGameLanguage } from '@app/shell/game-locale';
import { usePathGuideStore } from '@app/stores/path-guide-store';
import type { PathNews } from '@app/stores/path-guide-store';
import type { PathNewsShown } from '../PathRibbon.type';

const palaceNameOf = (palace: number | null): string => {
  const dungeon = palace === null ? undefined : dungeonForPalaceIndex(palace);
  return dungeon ? inGameLanguage(() => placeName(dungeon)) : '';
};

const noWay = (news: PathNews): boolean => news === 'not-yet' || news === 'unknown';

const usePathNews = (): PathNewsShown => {
  const { news, screens, palace, asked, target, trick } = usePathGuideStore();
  const [isFresh, setFresh] = useState(false);

  useEffect(() => {
    setFresh(true);
    const timer = setTimeout(() => setFresh(false), NEWS_SECONDS * SECOND_MS);
    return () => clearTimeout(timer);
  }, [news, asked, target]);

  return { news: trick !== null && noWay(news) ? 'trick' : news, screens, place: palaceNameOf(palace), trick: trick ?? '', isFresh };
};

export { usePathNews };
