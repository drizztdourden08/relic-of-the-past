/* @layer renderer-components @kind hook */
import { useEffect, useState } from 'react';
import { dungeonForPalaceIndex } from '@rotp/game-data';
import type { LogicTrickId } from '@rotp/randomizer';
import { placeName } from '@app/game/record-text';
import { NEWS_SECONDS, SECOND_MS } from '@app/path-guide';
import { inGameLanguage } from '@app/shell/game-locale';
import { usePathGuideStore } from '@app/stores/path-guide-store';
import type { PathNews } from '@app/stores/path-guide-store';

const palaceNameOf = (palace: number | null): string => {
  const dungeon = palace === null ? undefined : dungeonForPalaceIndex(palace);
  return dungeon ? inGameLanguage(() => placeName(dungeon)) : '';
};

const usePathNews = (): { news: PathNews; screens: number; place: string; trick: LogicTrickId | null; isFresh: boolean } => {
  const { news, screens, palace, trick, asked, target } = usePathGuideStore();
  const [isFresh, setFresh] = useState(false);

  useEffect(() => {
    setFresh(true);
    const timer = setTimeout(() => setFresh(false), NEWS_SECONDS * SECOND_MS);
    return () => clearTimeout(timer);
  }, [news, asked, target]);

  return { news, screens, place: palaceNameOf(palace), trick, isFresh };
};

export { usePathNews };
