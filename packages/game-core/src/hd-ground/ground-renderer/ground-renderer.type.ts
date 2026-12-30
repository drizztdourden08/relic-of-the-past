/* @layer bridge-wasm @kind types */
import type { CoreColors } from '../../hd-water/live-water/live-water.type';
import type { GlPass } from '../../shadow-casting/gl-passes';
import type { FrameMask } from '../../shadow-casting/renderer';
import type { BakeKeeper, GroundPlace } from '../ground-bake';

interface GroundScene {
  shown: readonly GroundPlace[];
  ahead: readonly GroundPlace[];
  mask: FrameMask;
  colors: CoreColors;
  left: number;
  top: number;
}

interface GroundTextures {
  picture: WebGLTexture;
  mask: WebGLTexture;
  entries: WebGLTexture;
  palette: WebGLTexture;
  tones: WebGLTexture;
}

interface GroundGl {
  gl: WebGL2RenderingContext;
  quad: WebGLBuffer;
  show: GlPass;
  keeper: BakeKeeper;
  textures: GroundTextures;
}

interface GroundRenderer {
  render: (picture: HTMLCanvasElement, scene: GroundScene) => boolean;
  dispose: () => void;
}

type FiveBitColor = readonly [red: number, green: number, blue: number];

export type { FiveBitColor, GroundGl, GroundRenderer, GroundScene, GroundTextures };
