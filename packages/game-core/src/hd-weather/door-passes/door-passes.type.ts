/* @layer bridge-wasm @kind types */
import type { SkyPass } from '../../shadow-casting/doors/doors.type';
import type { WeatherState } from '../weather-now';

interface SkyExtras {
  floats: Record<string, number>;
  vectors?: Record<string, readonly number[]>;
}

interface SkyPlan {
  frag: string;
  isShown: (state: WeatherState) => boolean;
  extrasOf: (state: WeatherState) => SkyExtras;
  flash?: SkyPass['flash'];
}

export type { SkyPlan };
