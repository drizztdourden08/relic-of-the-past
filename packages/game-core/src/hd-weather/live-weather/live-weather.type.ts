/* @layer bridge-wasm @kind types */
import type { FrameMask } from '../../shadow-casting/renderer';
import type { CoreWeather } from '../core-weather';
import type { StormClock } from '../storm';
import type { Wind } from '../wind';

interface WeatherView {
  picture: HTMLCanvasElement;
  mask: FrameMask;
  world: readonly [x: number, y: number];
}

interface LiveWeatherFrame {
  core: CoreWeather;
  view: WeatherView;
  time: number;
  isGentle: boolean;
}

interface LiveWeather {
  draw: (frame: LiveWeatherFrame) => boolean;
  rest: () => void;
}

interface WeatherState {
  rain: number;
  wind: Wind;
  storm: StormClock;
  lastTime: number;
  area: number;
}

export type { LiveWeather, LiveWeatherFrame, WeatherState };
