/* @layer renderer-stores @kind types */
import type { HiddenWay } from '@rotp/navigation';
import type { LogicTrickId } from '@rotp/randomizer';

type PathNews =
  | 'none' | 'looking' | 'shown' | 'trick' | 'fly' | 'hidden' | 'work' | 'work-ahead' | 'key' | 'small-key' | 'big-key' | 'money' | 'not-yet' | 'here' | 'no-stand' | 'unknown';

interface PathNewsFacts {
  screens: number;
  palace: number | null;
  trick: LogicTrickId | null;
  landing: number | null;
  hiddenBy: HiddenWay | null;
  hasWay: boolean;
}

interface PathGuideShown extends PathNewsFacts {
  target: string | null;
  tricks: string;
  news: PathNews;
}

interface PathGuideState extends PathGuideShown {
  asked: number;
  sold: string | null;
  ask: (target: string, isOpen: boolean, tricks?: string) => void;
  sell: (target: string) => void;
  tell: (news: PathNews, facts?: PathNewsFacts) => void;
  drop: () => void;
}

export type { PathGuideShown, PathGuideState, PathNews, PathNewsFacts };
