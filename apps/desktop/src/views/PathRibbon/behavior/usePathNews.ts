/* @layer renderer-components @kind hook */
import { useEffect, useState } from 'react';
import { NEWS_SECONDS } from '@app/path-guide';
import { usePathGuideStore } from '@app/stores/path-guide-store';
import type { PathNews } from '@app/stores/path-guide-store';

const MS = 1000;

const usePathNews = (): { news: PathNews; screens: number; isFresh: boolean } => {
  const { news, screens, asked, target } = usePathGuideStore();
  const [isFresh, setFresh] = useState(false);

  useEffect(() => {
    setFresh(true);
    const timer = setTimeout(() => setFresh(false), NEWS_SECONDS * MS);
    return () => clearTimeout(timer);
  }, [news, asked, target]);

  return { news, screens, isFresh };
};

export { usePathNews };
