/* @layer bridge-wasm @kind types */
import type { CoreLightFrame } from '../../shadow-casting/core-frame';

interface RainGround {
  cells: Uint8Array;
  cols: number;
  rows: number;
  home: readonly [x: number, y: number];
}

interface JoinedRainGround {
  follow: (core: CoreLightFrame) => RainGround | null;
  rest: () => void;
}

interface GroundTexture {
  show: (ground: RainGround | null) => { texture: WebGLTexture; place: readonly number[] };
  dispose: () => void;
}

export type { GroundTexture, JoinedRainGround, RainGround };
