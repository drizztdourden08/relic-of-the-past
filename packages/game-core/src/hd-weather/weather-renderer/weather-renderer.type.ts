/* @layer bridge-wasm @kind types */
import type { FrameMask } from '../../shadow-casting/renderer';
import type { GlPass, Layer } from '../../shadow-casting/gl-passes';
import type { WeatherState } from '../weather-now';

interface WeatherFrame {
  picture: TexImageSource;
  mask: FrameMask;
  world: readonly [x: number, y: number];
  state: WeatherState;
  share: number;
}

interface WeatherRenderer {
  resize: (width: number, height: number) => void;
  render: (frame: WeatherFrame) => void;
  clear: () => void;
  dispose: () => void;
}

interface WeatherPasses {
  light: GlPass;
  picture: GlPass;
  rain: GlPass;
}

interface WeatherGl {
  gl: WebGL2RenderingContext;
  quad: WebGLBuffer;
  passes: WeatherPasses;
  picture: WebGLTexture;
  mask: WebGLTexture;
  blank: WebGLTexture;
  lit: Layer | null;
}

export type { WeatherFrame, WeatherGl, WeatherPasses, WeatherRenderer };
