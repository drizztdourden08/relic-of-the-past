/* @layer bridge-wasm @kind types */
import type { CoreColors } from '../../hd-water/live-water/live-water.type';
import type { GlPass } from '../../shadow-casting/gl-passes';
import type { FrameMask } from '../../shadow-casting/renderer';
import type { WindUniforms } from '../../wind-now';
import type { SeasonShares } from '../season-calendar';
import type { SeasonLand } from '../season-land';

interface SeasonScene {
  lands: readonly SeasonLand[];
  shares: SeasonShares;
  isDark: boolean;
  mask: FrameMask;
  colors: CoreColors;
  wind: WindUniforms;
  seconds: number;
  left: number;
  top: number;
}

interface SeasonGl {
  gl: WebGL2RenderingContext;
  quad: WebGLBuffer;
  paint: GlPass;
  picture: WebGLTexture;
  mask: WebGLTexture;
  entries: WebGLTexture;
  palette: WebGLTexture;
  marks: Map<SeasonLand, WebGLTexture>;
}

interface SeasonRenderer {
  render: (picture: HTMLCanvasElement, scene: SeasonScene) => boolean;
  dispose: () => void;
}

export type { SeasonGl, SeasonRenderer, SeasonScene };
