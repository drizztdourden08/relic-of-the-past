/* @layer renderer-stores @kind types */
type PathNews =
  | 'none' | 'looking' | 'shown' | 'hidden' | 'work' | 'work-ahead' | 'key' | 'small-key' | 'big-key' | 'money' | 'not-yet' | 'trick' | 'unknown';

interface PathNewsFacts {
  screens: number;
  palace: number | null;
}

interface PathGuideShown extends PathNewsFacts {
  target: string | null;
  trick: string | null;
  news: PathNews;
}

interface PathGuideState extends PathGuideShown {
  asked: number;
  sold: string | null;
  ask: (target: string, isOpen: boolean, trick: string | null) => void;
  sell: (target: string) => void;
  tell: (news: PathNews, facts?: PathNewsFacts) => void;
  drop: () => void;
}

export type { PathGuideShown, PathGuideState, PathNews, PathNewsFacts };
