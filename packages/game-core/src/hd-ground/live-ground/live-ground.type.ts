/* @layer bridge-wasm @kind types */
import type { CoreColors } from '../../hd-water/live-water/live-water.type';
import type { WeatherState } from '../../hd-weather/weather-now/weather-now.type';
import type { AreaTiles } from '../../shadow-casting/area-tiles';
import type { CoreLightFrame } from '../../shadow-casting/core-frame';
import type { GroundPlace } from '../ground-bake';
import type { GroundKinds } from '../ground-kinds';
import type { GroundScene } from '../ground-renderer';

interface GroundAhead {
  area: number;
  tiles: () => AreaTiles | null;
}

interface GroundLook {
  core: CoreLightFrame;
  colors: CoreColors;
  ahead: GroundAhead | null;
  weather: Pick<WeatherState, 'rain' | 'gloom'>;
  isStill: boolean;
  left: number;
  top: number;
  time: number;
}

interface TileMark {
  words: Uint16Array;
  inks: string;
}

interface KnownGround {
  place: GroundPlace;
  mark: TileMark;
}

interface ComingGround {
  area: number;
  mark: TileMark;
  next: () => GroundKinds | null;
}

interface LiveGround {
  follow: (look: GroundLook) => GroundScene | null;
  rest: () => void;
}

export type { ComingGround, GroundAhead, GroundLook, KnownGround, LiveGround, TileMark };
