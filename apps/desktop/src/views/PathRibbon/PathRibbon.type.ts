/* @layer renderer-components @kind types */
import type { LogicTrickId } from '@rotp/randomizer';
import type { PathNews, PathNewsFacts } from '@app/stores/path-guide-store';

interface PathRibbonProps {
  width: number;
  height: number;
}

interface PathNewsProps {
  showsScreens: boolean;
}

interface PathTrickProps {
  trick: LogicTrickId | null;
}

interface PathNewsRead extends Omit<PathNewsFacts, 'palace'> {
  news: PathNews;
  place: string;
  isFresh: boolean;
}

interface PathShutProps {
  news: Exclude<PathNews, 'none' | 'looking' | 'shown' | 'trick' | 'fly'>;
  place: string;
  hiddenBy: PathNewsFacts['hiddenBy'];
}

interface PathFlyProps {
  landing: number | null;
}

interface LayerWatch {
  look: (isShown: boolean) => boolean;
  stop: () => void;
}

export type { LayerWatch, PathFlyProps, PathNewsProps, PathNewsRead, PathRibbonProps, PathShutProps, PathTrickProps };
