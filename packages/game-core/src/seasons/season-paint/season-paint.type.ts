/* @layer bridge-wasm @kind types */
import type { CoreColors, DrawnBox } from '../../hd-water/live-water/live-water.type';
import type { GlPass } from '../../shadow-casting/gl-passes';
import type { CoreCast } from '../../shadow-casting/core-frame';
import type { FrameMask } from '../../shadow-casting/renderer';
import type { WindUniforms } from '../../wind-now';
import type { CarriedPlant } from '../carried-plants';
import type { LeafFrame, LeafPass, LeafPatch } from '../leaf-paint';
import type { SeasonShares } from '../season-calendar';
import type { SeasonLand } from '../season-land';

interface SeasonScene {
  paletteOf?: ((area: number) => Uint16Array | null) | null;
  lands: readonly SeasonLand[];
  shares: SeasonShares;
  isDark: boolean;
  mask: FrameMask;
  colors: CoreColors;
  wind: WindUniforms;
  seconds: number;
  left: number;
  top: number;
  casts: readonly CoreCast[];
  plants: readonly CarriedPlant[];
  patches: readonly LeafPatch[];
  lying: number;
  sun: LeafFrame['sun'];
}

interface SeasonGl {
  gl: WebGL2RenderingContext;
  quad: WebGLBuffer;
  paint: GlPass;
  leaves: LeafPass;
  picture: WebGLTexture;
  mask: WebGLTexture;
  entries: WebGLTexture;
  palette: WebGLTexture;
  marks: Map<SeasonLand, WebGLTexture>;
}

interface SeasonRenderer {
  render: (picture: HTMLCanvasElement, scene: SeasonScene, drawnBox: DrawnBox) => boolean;
  dispose: () => void;
}

interface LandRun {
  isFirst: boolean;
  target: { width: number; height: number };
}

export type { LandRun, SeasonGl, SeasonRenderer, SeasonScene };
