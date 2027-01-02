/* @layer bridge-wasm @kind types */
import type { CoreColors } from '../../hd-water/live-water/live-water.type';
import type { ShadowCastingProject } from '../../shadow-casting-types';
import type { AreaTiles } from '../../shadow-casting/area-tiles';
import type { CoreLightFrame } from '../../shadow-casting/core-frame';
import type { GroundPlace } from '../ground-bake';
import type { BladeScene } from '../ground-blades';
import type { CutSpot, Cuts } from '../ground-cuts';
import type { GroundKinds } from '../ground-kinds';
import type { GroundScene } from '../ground-renderer';
import type { SpikeScene } from '../ground-spikes';
import type { JoinedGround } from '../joined-ground';
import type { GroundParts, InkPair, SurfaceMap } from '../ground-surfaces';

interface GroundWish {
  parts: GroundParts;
  isMoving: boolean;
  hasShades: boolean;
}

interface GroundLook extends Omit<GroundWish, 'isMoving'> {
  core: CoreLightFrame;
  colors: CoreColors;
  project: ShadowCastingProject | null;
  hour: number | null;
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

interface GroundOrder {
  project: null;
  tiles: AreaTiles;
  parts: GroundParts;
  isRoom: boolean;
}

type GroundSlip = Omit<GroundKinds, 'surface'> & { surface: Omit<SurfaceMap, 'pairs'> & { pairs: readonly InkPair[] } };

interface GroundStore {
  build: (land: BuildLand) => void;
  isBuilding: () => boolean;
  find: (area: number) => KnownGround | undefined;
  places: () => GroundPlace[];
  keep: (wanted: readonly number[]) => void;
  goOn: () => void;
  compare: (here: KnownGround, land: BuildLand) => readonly CutSpot[];
  clear: () => void;
  take: (parts: GroundParts) => void;
}

interface JoinedGrounds {
  warmExit: (look: GroundLook) => JoinedGround | undefined;
  isShown: () => boolean;
  follow: (look: GroundLook) => { joined: JoinedGround; cut: readonly CutSpot[]; home: readonly [x: number, y: number] };
  rest: () => void;
}

interface JoinedRoomGrounds {
  follow: (look: GroundLook) => JoinedGround;
  rest: () => void;
}

interface GroundLives {
  store: GroundStore;
  cuts: Cuts;
  lifeAt: (look: GroundLook) => GroundLife;
  spikesAt: (look: GroundLook, shown: readonly GroundPlace[]) => SpikeScene | null;
  bladesAt: (look: GroundLook, place: GroundPlace | undefined) => BladeScene | null;
}

interface JoinedScenes extends Pick<JoinedGrounds, 'rest'> {
  prepare: (look: GroundLook) => GroundScene;
  follow: (look: GroundLook, land: Pick<LandNow, 'isRoom' | 'key'>) => GroundScene | null;
}

interface LiveGround {
  isLeftAlone: () => boolean;
  follow: (look: GroundLook) => GroundScene | null;
  rest: () => void;
}

export type { BuildLand, ComingGround, GroundLife, GroundLives, GroundLook, GroundOrder, GroundSlip, GroundStore, GroundWish, JoinedGrounds, JoinedRoomGrounds, JoinedScenes, KnownGround, LandNow, LiveGround, TileMark };
