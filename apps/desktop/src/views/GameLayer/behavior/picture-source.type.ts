/* @layer renderer-components @kind types */
import type { EdgeGlowRenderer, ShadowCastingProject } from '@rotp/game-core';
import type { ViewportInfo } from '@app/game';

interface GlowSource {
  viewport: () => ViewportInfo | null;
  cleanFrame: () => Parameters<EdgeGlowRenderer['render']>[2];
  drawn: (fxCanvas: HTMLCanvasElement) => void;
}

interface ShadowSource {
  viewport: () => ViewportInfo | null;
  loadProject: () => Promise<ShadowCastingProject | null>;
  watchProject: (set: (project: ShadowCastingProject | null) => void) => () => void;
  isDirty: () => boolean;
  debugMode: () => boolean;
}

export type { GlowSource, ShadowSource };
