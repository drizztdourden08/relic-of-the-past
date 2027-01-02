/* @layer renderer-stores @kind types */
import type { HiddenWay } from '@rotp/navigation';
import type { LogicTrickId } from '@rotp/randomizer';

type PathNews =
  | 'none' | 'looking' | 'shown' | 'trick' | 'fly' | 'hidden' | 'work' | 'work-ahead' | 'pegs' | 'switch' | 'room' | 'key' | 'small-key' | 'big-key' | 'money' | 'not-yet' | 'here' | 'step' | 'no-stand' | 'unknown';

type PathStep = 'whirlpool' | 'warp' | 'hole' | 'hookshot' | 'mirror' | 'small-key' | 'big-key';

interface PathNewsFacts {
  screens: number;
  palace: number | null;
  trick: LogicTrickId | null;
  landing: number | null;
  hiddenBy: HiddenWay | null;
  step: PathStep | null;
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

export type { PathGuideShown, PathGuideState, PathNews, PathNewsFacts, PathStep };
