/* @layer bridge-wasm @kind types */
import type { WeatherState } from '../weather-now';
import type { AirFrame } from '../weather-renderer/weather-renderer.type';

interface CrownRoofFrame extends AirFrame {
  share: number;
  mask: WebGLTexture;
  lit: WebGLTexture;
}

interface CrownRoof {
  draw: (state: WeatherState, frame: CrownRoofFrame) => void;
  dispose: () => void;
}

export type { CrownRoof, CrownRoofFrame };
