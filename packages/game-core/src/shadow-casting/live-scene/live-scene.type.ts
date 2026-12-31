/* @layer bridge-wasm @kind types */
import type { FireAir, FireSpot } from '../../real-fire';
import type { AddedLamp } from '@rotp/game-data';
import type { ClockSetting, ShadowCastingProject, ShadowMood } from '../../shadow-casting-types';
import type { LandOrder } from '../../land-builder';
import type { AreaPixels } from '../area-tiles';
import type { CoreLightFrame, CoreRoom } from '../core-frame';
import type { FlameNow, FlameWish } from '../flame-sway';
import type { BladeNow, BladeWish } from '../../sword-glow';
import type { GroundBase, LightScene, SceneLamp } from '../height-scene';
import type { MixedLights } from '../moving-lights';
import type { Rect } from '../joined-land';
import type { LightFrame, ShadowRenderer, WaterOver } from '../renderer';
import type { RoomStep } from '../room-scene';

interface LiveView {
  picture: HTMLCanvasElement;
  isClean: boolean;
  waterOver: WaterOver | null;
  left: number;
  top: number;
  width: number;
  height: number;
  drawnBox: readonly [left: number, top: number, right: number, bottom: number];
  goesOn: boolean;
}

interface SwordFrame {
  wish: BladeWish;
  colors: { entries: Uint8Array; palette: Uint16Array } | null;
}

interface LiveFrame {
  clock: ClockSetting;
  project: ShadowCastingProject;
  core: CoreLightFrame;
  view: LiveView;
  flame: FlameNow;
  sword?: SwordFrame | null;
  blade?: BladeNow | null;
  time: number;
}

type AirDrift = (frame: LiveFrame) => readonly [x: number, y: number];
type LiveAsk = Omit<LiveFrame, 'flame'> & { flame: FlameWish };

type LitWhere = 'none' | 'outside' | 'room';

interface Arrival {
  start: () => void;
  isComing: () => boolean;
  step: (core: CoreLightFrame, isReady: boolean, time: number) => 'covers' | 'opens' | 'passes';
}

interface PastRoom {
  index: number;
  words: Uint16Array | null;
  scene: LightScene;
  fires: readonly FireSpot[];
}

interface LiveRoom {
  leave: () => void;
  draw: (frame: LiveFrame, room: CoreRoom, hour: number) => boolean;
  rest: () => void;
}

interface Ember {
  lamp: SceneLamp;
  since: number;
}

interface RoomState {
  index: number;
  words: Uint16Array | null;
  seen: Uint16Array | null;
  colors: Uint16Array | null;
  before: PastRoom | null;
  scene: LightScene | null;
  added: readonly AddedLamp[];
  fires: readonly FireSpot[];
  burnt: Uint16Array | null;
  embers: readonly Ember[];
  lampMark: number;
  hasLamps: boolean;
  hasFire: boolean;
  base: GroundBase | null;
  coming: RoomStep | null;
  isDark: boolean;
  sinceLook: number;
  flames: number;
  strength: number;
  lastTime: number;
}

interface LiveScene {
  draw: (ask: LiveAsk) => LitWhere;
  hour: () => number | null;
  rest: () => void;
}

interface LiveState {
  shownHour: number | null;
  strength: number;
  clearness: number;
  mood: ShadowMood | null;
  hour: number;
  lastTime: number;
}

interface LivePlace {
  beside?: number;
  area: number;
  project: ShadowCastingProject;
  scene: LightScene;
  words: Uint16Array;
  pictures: Uint16Array;
  aboveWater?: Uint8Array;
  isFlat?: boolean;
}

interface FreshTiles {
  place: LivePlace;
  words: Uint16Array;
  pixels: AreaPixels;
  changed: readonly number[];
}

interface PlaceShelf {
  shown: () => readonly LivePlace[];
  show: (places: readonly LivePlace[]) => void;
  arrive: (place: LivePlace, isSliding: boolean) => void;
  replace: (before: LivePlace, place: LivePlace) => void;
}

interface LivePlaces {
  list: () => readonly LivePlace[];
  area: () => number;
  isThere: () => boolean;
  follow: (project: ShadowCastingProject, core: CoreLightFrame, time: number) => void;
  clear: () => void;
}

interface JoinedState {
  project: ShadowCastingProject | null;
  window: Rect | null;
  wished: Rect | null;
  scene: LightScene | null;
  laid: readonly LivePlace[];
  asked: readonly LandOrder[];
  fresh: FreshTiles | null;
  area: number;
  turn: number;
  waitsFrom: number | null;
}

interface JoinedPlaces {
  isThere: () => boolean;
  follow: (project: ShadowCastingProject, core: CoreLightFrame, view: LiveView, time: number) => void;
  frame: (frame: LiveFrame) => LightFrame['places'];
  clear: () => void;
  drop: () => void;
}

interface RoomParts {
  room: CoreRoom;
  hour: number;
  state: RoomState;
  mixed: MixedLights;
}

interface OutsideParts {
  state: LiveState;
  places: LightFrame['places'];
  air: FireAir;
  mixed: MixedLights;
  drift: ReturnType<AirDrift>;
}

type Story = Record<'isRaining' | 'hasPendant', boolean> & { stage: number };

export type {
  AirDrift, Arrival, FreshTiles, JoinedPlaces, JoinedState, LitWhere, LiveAsk, LiveFrame, LivePlace, LivePlaces, LiveRoom, LiveScene, LiveState, LiveView,
  OutsideParts, PlaceShelf, RoomParts, RoomState, ShadowRenderer, Story, SwordFrame,
};
