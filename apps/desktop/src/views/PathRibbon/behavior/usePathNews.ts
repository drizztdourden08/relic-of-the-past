/* @layer renderer-components @kind hook */
import { useEffect, useState } from 'react';
import { NEWS_SECONDS, SECOND_MS } from '@app/path-guide';
import { usePathGuideStore } from '@app/stores/path-guide-store';
import type { PathNews } from '@app/stores/path-guide-store';

const usePathNews = (): { news: PathNews; screens: number; isFresh: boolean } => {
  const { news, screens, asked, target } = usePathGuideStore();
  const [isFresh, setFresh] = useState(false);

  useEffect(() => {
    setFresh(true);
    const timer = setTimeout(() => setFresh(false), NEWS_SECONDS * SECOND_MS);
    return () => clearTimeout(timer);
  }, [news, asked, target]);

  return { news, screens, isFresh };
};

export { usePathNews };
