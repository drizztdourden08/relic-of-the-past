/* @layer renderer-components @kind types */
interface PathRibbonProps {
  width: number;
  height: number;
}

interface PathNewsProps {
  showsScreens: boolean;
}

interface LayerWatch {
  look: (isShown: boolean) => boolean;
  stop: () => void;
}

export type { LayerWatch, PathNewsProps, PathRibbonProps };
