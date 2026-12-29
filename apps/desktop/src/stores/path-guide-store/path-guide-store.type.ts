/* @layer renderer-stores @kind types */
type PathNews =
  | 'none' | 'looking' | 'shown' | 'hidden' | 'work' | 'work-ahead' | 'key' | 'small-key' | 'big-key' | 'money' | 'not-yet' | 'unknown';

interface PathNewsFacts {
  screens: number;
  palace: number | null;
}

interface PathGuideShown extends PathNewsFacts {
  target: string | null;
  news: PathNews;
}

interface PathGuideState extends PathGuideShown {
  asked: number;
  ask: (target: string, isOpen: boolean) => void;
  tell: (news: PathNews, facts?: PathNewsFacts) => void;
  drop: () => void;
}

export type { PathGuideShown, PathGuideState, PathNews, PathNewsFacts };
