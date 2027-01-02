/* @layer bridge-wasm @kind types */
import type { CoreLightFrame } from '../../shadow-casting/core-frame';
import type { ShadowCastingProject } from '../../shadow-casting-types';

interface WatchView {
  core: CoreLightFrame;
  project: ShadowCastingProject;
  hasLeaves?: boolean;
}

interface WatchState {
  ahead: readonly number[];
  sinceLook: number;
  area: number;
  turn: number;
  isShown: boolean;
}

interface LandSize {
  area: number;
  width: number;
  height: number;
}

interface LandWatch<Land> {
  look: (view: WatchView) => void;
  arrive: (core: CoreLightFrame) => boolean;
  area: () => number;
  known: (core: CoreLightFrame) => readonly Land[];
  shown: (core: CoreLightFrame) => readonly Land[];
  missing: (core: CoreLightFrame) => readonly number[];
  isJoined: (core: CoreLightFrame) => boolean;
  palette: (area: number) => Uint16Array | null;
  rest: () => void;
}

export type { LandSize, LandWatch, WatchState, WatchView };
