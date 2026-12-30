/* @layer renderer-components @kind types */
import type { PathNews } from '@app/stores/path-guide-store';

interface PathRibbonProps {
  width: number;
  height: number;
}

interface PathNewsProps {
  showsScreens: boolean;
}

interface PathNewsShown {
  news: PathNews;
  screens: number;
  place: string;
  trick: string;
  isFresh: boolean;
}

interface LayerWatch {
  look: (isShown: boolean) => boolean;
  stop: () => void;
}

export type { LayerWatch, PathNewsProps, PathNewsShown, PathRibbonProps };
