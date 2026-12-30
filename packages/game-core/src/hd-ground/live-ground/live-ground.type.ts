/* @layer bridge-wasm @kind types */
import type { CoreColors } from '../../hd-water/live-water/live-water.type';
import type { WeatherState } from '../../hd-weather/weather-now/weather-now.type';
import type { ShadowCastingProject } from '../../shadow-casting-types';
import type { AreaTiles } from '../../shadow-casting/area-tiles';
import type { CoreLightFrame } from '../../shadow-casting/core-frame';
import type { GroundPlace } from '../ground-bake';
import type { GroundKinds } from '../ground-kinds';
import type { GroundScene } from '../ground-renderer';
import type { GroundParts } from '../ground-surfaces';

interface GroundLook {
  core: CoreLightFrame;
  colors: CoreColors;
  parts: GroundParts;
  project: ShadowCastingProject | null;
  hour: number | null;
  dayMinutes: number;
  weather: Pick<WeatherState, 'rain' | 'gloom'>;
  isStill: boolean;
  left: number;
  top: number;
  time: number;
}

type GroundLife = Pick<GroundScene, 'movers' | 'footRows' | 'wind'>;

interface TileMark {
  words: Uint16Array;
  inks: string;
}

interface LandNow {
  key: number;
  isRoom: boolean;
  home: readonly [x: number, y: number];
  tiles: () => AreaTiles | null;
}

type BuildLand = Omit<LandNow, 'tiles'> & { tiles: AreaTiles };

interface KnownGround {
  place: GroundPlace;
  mark: TileMark;
}

interface ComingGround {
  land: Omit<BuildLand, 'tiles'>;
  mark: TileMark;
  next: () => GroundKinds | null;
}

interface GroundStore {
  build: (land: BuildLand) => void;
  isBuilding: () => boolean;
  find: (area: number) => KnownGround | undefined;
  places: () => GroundPlace[];
  keep: (wanted: readonly number[]) => void;
  goOn: () => void;
  compare: (here: KnownGround, land: BuildLand) => void;
  clear: () => void;
  take: (parts: GroundParts) => void;
}

interface LiveGround {
  follow: (look: GroundLook) => GroundScene | null;
  rest: () => void;
}

export type { BuildLand, ComingGround, GroundLife, GroundLook, GroundStore, KnownGround, LandNow, LiveGround, TileMark };
