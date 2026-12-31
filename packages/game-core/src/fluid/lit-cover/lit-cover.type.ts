/* @layer bridge-wasm @kind types */
import type { Rect } from '../places/places.type';

interface PictureView {
  rect: Rect;
  frame: number;
  link: readonly [x: number, y: number];
}

interface OldPicture {
  shift: readonly [x: number, y: number];
  plain: number;
}

interface CoverScene {
  width: number;
  height: number;
  moved: readonly [x: number, y: number];
  link: readonly [x: number, y: number];
  plain: Uint8Array | null;
  bright: number;
  shares: Uint8Array;
}

interface KeptPicture {
  view: PictureView | null;
  isTaken: boolean;
}

interface LitCover {
  keep: (layers: readonly HTMLCanvasElement[], hasLight: boolean) => void;
  draw: () => boolean;
  dispose: () => void;
}

export type { CoverScene, KeptPicture, LitCover, OldPicture, PictureView };
