/* @layer bridge-wasm @kind types */
import type { SkyPass } from '../../shadow-casting/doors/doors.type';
import type { ShownPlace } from '../../shadow-casting/renderer';
import type { WeatherState } from '../weather-now';

interface SkyExtras {
  floats: Record<string, number>;
  vectors?: Record<string, readonly number[]>;
  textures?: Record<string, WebGLTexture>;
}

interface SkyPlan {
  frag: string;
  isShown: (state: WeatherState) => boolean;
  extrasOf: (state: WeatherState, place: ShownPlace) => SkyExtras;
  flash?: SkyPass['flash'];
}

export type { SkyPlan };
