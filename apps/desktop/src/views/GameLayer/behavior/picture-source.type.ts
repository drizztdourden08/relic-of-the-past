/* @layer renderer-components @kind types */
import type { EdgeGlowRenderer } from '@rotp/game-core';
import type { ViewportInfo } from '@app/game';

interface GlowSource {
  viewport: () => ViewportInfo | null;
  cleanFrame: () => Parameters<EdgeGlowRenderer['render']>[2];
  isPulled?: boolean;
  drawn: (fxCanvas: HTMLCanvasElement) => void;
}

export type { GlowSource };
