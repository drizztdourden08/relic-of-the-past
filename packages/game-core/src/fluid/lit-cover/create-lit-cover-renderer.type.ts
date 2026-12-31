/* @layer bridge-wasm @kind types */
import type { CoverScene } from './lit-cover.type';

interface LitCoverRenderer {
  take: (lit: HTMLCanvasElement) => void;
  render: (scene: CoverScene, size: Pick<HTMLCanvasElement, 'width' | 'height'>) => boolean;
  dispose: () => void;
}

export type { LitCoverRenderer };
