/* @layer bridge-wasm @kind types */
interface RainGround {
  cells: Uint8Array;
  cols: number;
  rows: number;
  home: readonly [x: number, y: number];
}

interface GroundTexture {
  show: (ground: RainGround | null) => { texture: WebGLTexture; place: readonly number[] };
  dispose: () => void;
}

export type { GroundTexture, RainGround };
