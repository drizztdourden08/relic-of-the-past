/* @layer bridge-wasm @kind types */
import type { SkyPass } from '../../shadow-casting/doors/doors.type';
import type { WeatherState } from '../weather-now';

interface SkyExtras {
  floats: Record<string, number>;
  vectors?: Record<string, readonly number[]>;
  textures?: Record<string, WebGLTexture>;
}

interface SkyBegun {
  extrasOf: (state: WeatherState) => SkyExtras;
  dispose?: () => void;
}

interface SkyPlan {
  frag: string;
  isShown: (state: WeatherState) => boolean;
  begin: (gl: WebGL2RenderingContext) => SkyBegun;
  flash?: SkyPass['flash'];
}

export type { SkyPlan };
