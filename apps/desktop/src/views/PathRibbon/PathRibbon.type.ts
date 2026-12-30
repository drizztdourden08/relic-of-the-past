/* @layer renderer-components @kind types */
import type { LogicTrickId } from '@rotp/randomizer';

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

interface LayerWatch {
  look: (isShown: boolean) => boolean;
  stop: () => void;
}

export type { LayerWatch, PathNewsProps, PathRibbonProps, PathTrickProps };
