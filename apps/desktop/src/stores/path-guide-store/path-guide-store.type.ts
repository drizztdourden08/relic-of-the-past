/* @layer renderer-stores @kind types */
type PathNews = 'none' | 'looking' | 'shown' | 'hidden' | 'money' | 'not-yet' | 'unknown';

interface PathGuideShown {
  target: string | null;
  news: PathNews;
  screens: number;
}

interface PathGuideState extends PathGuideShown {
  asked: number;
  ask: (target: string, isOpen: boolean) => void;
  tell: (news: PathNews, screens?: number) => void;
  drop: () => void;
}

export type { PathGuideShown, PathGuideState, PathNews };
