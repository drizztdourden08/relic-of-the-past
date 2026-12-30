/* @layer bridge-wasm @kind types */
import type { AddedLamp } from '@rotp/game-data';
import type { ClockSetting, ShadowCastingProject, ShadowMood } from '../../shadow-casting-types';
import type { AreaPixels } from '../area-tiles';
import type { CoreLightFrame, CoreRoom } from '../core-frame';
import type { BladeNow, BladeWish } from '../../sword-glow';
import type { GroundBase, LightScene } from '../height-scene';
import type { MixedLights } from '../moving-lights';
import type { ShadowRenderer, WaterOver } from '../renderer';
import type { RoomStep } from '../room-scene';

interface LiveView {
  picture: HTMLCanvasElement;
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
  sword?: SwordFrame | null;
  blade?: BladeNow | null;
  time: number;
}

type LitWhere = 'none' | 'outside' | 'room';

interface LiveRoom {
  draw: (frame: LiveFrame, room: CoreRoom, hour: number) => boolean;
  rest: () => void;
}

interface RoomState {
  index: number;
  words: Uint16Array | null;
  scene: LightScene | null;
  added: readonly AddedLamp[];
  lampMark: number;
  base: GroundBase | null;
  coming: RoomStep | null;
  isDark: boolean;
  sinceLook: number;
  flames: number;
  strength: number;
  lastTime: number;
}

interface LiveScene {
  draw: (frame: LiveFrame) => LitWhere;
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
  area: number;
  project: ShadowCastingProject;
  scene: LightScene;
  words: Uint16Array;
}

interface ComingPlace {
  area: number;
  project: ShadowCastingProject;
  words: Uint16Array;
  scene: LightScene | null;
  next: () => LightScene | null;
}

interface FreshTiles {
  place: LivePlace;
  words: Uint16Array;
  pixels: AreaPixels;
  changed: readonly number[];
}

interface PlaceShelf {
  shown: () => readonly LivePlace[];
  kept: () => readonly LivePlace[];
  show: (places: readonly LivePlace[]) => void;
  arrive: (place: LivePlace) => void;
  replace: (before: LivePlace, place: LivePlace) => void;
}

interface LivePlaces {
  list: () => readonly LivePlace[];
  area: () => number;
  follow: (project: ShadowCastingProject, core: CoreLightFrame, time: number) => void;
  clear: () => void;
}

interface RoomParts {
  room: CoreRoom;
  hour: number;
  state: RoomState;
  scene: LightScene;
  mixed: MixedLights;
}

interface OutsideParts {
  state: LiveState;
  places: readonly LivePlace[];
  mixed: MixedLights;
}

type Story = Record<'isRaining' | 'hasPendant', boolean> & { stage: number };

export type {
  ComingPlace, FreshTiles, LitWhere, LiveFrame, LivePlace, LivePlaces, LiveRoom, LiveScene, LiveState, OutsideParts, PlaceShelf, RoomParts, RoomState, ShadowRenderer, Story,
  SwordFrame,
};
