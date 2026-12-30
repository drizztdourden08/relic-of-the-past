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

interface AirDrawing {
  gl: WebGL2RenderingContext;
  world: readonly [x: number, y: number];
  size: { width: number; height: number };
  share: number;
  mask: WebGLTexture;
  lit: WebGLTexture;
}

interface WeatherRenderer {
  resize: (width: number, height: number) => void;
  render: (frame: WeatherFrame) => void;
  dispose: () => void;
}

interface WeatherPasses {
  light: GlPass;
  picture: GlPass;
  rain: GlPass;
  clouds: GlPass;
  mist: GlPass;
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

export type { AirDrawing, WeatherFrame, WeatherGl, WeatherPasses, WeatherRenderer };
