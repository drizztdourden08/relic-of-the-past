/* @layer bridge-wasm @kind types */
import type { FrameMask } from '../../shadow-casting/renderer';
import type { GlPass, Layer } from '../../shadow-casting/gl-passes';
import type { Flash } from '../storm';
import type { Wind } from '../wind';

interface CarriedLamp {
  x: number;
  y: number;
  strength: number;
}

interface WeatherFrame {
  picture: TexImageSource;
  mask: FrameMask;
  world: readonly [x: number, y: number];
  time: number;
  rain: number;
  dark: number;
  open: number;
  flash: Flash;
  wind: Wind;
  lamp: CarriedLamp | null;
  isDarkWorld: boolean;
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

export type { CarriedLamp, WeatherFrame, WeatherGl, WeatherPasses, WeatherRenderer };
