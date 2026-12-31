/* @layer bridge-wasm @kind types */
import type { CoreLightFrame } from '../../shadow-casting/core-frame';
import type { ShadowCastingProject } from '../../shadow-casting-types';

interface WatchView {
  core: CoreLightFrame;
  project: ShadowCastingProject;
  hasLeaves?: boolean;
}

interface LandWatch<Land> {
  look: (view: WatchView) => void;
  arrive: (core: CoreLightFrame) => boolean;
  area: () => number;
  known: (core: CoreLightFrame) => readonly Land[];
  shown: (core: CoreLightFrame) => readonly Land[];
  rest: () => void;
}

export type { LandWatch, WatchView };
