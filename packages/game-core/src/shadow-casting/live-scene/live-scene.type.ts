/* @layer bridge-wasm @kind types */
import type { AddedLamp } from '@rotp/game-data';
import type { ClockSetting, ShadowCastingProject, ShadowMood } from '../../shadow-casting-types';
import type { CoreLightFrame, CoreRoom } from '../core-frame';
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

interface LiveFrame {
  clock: ClockSetting;
  project: ShadowCastingProject;
  core: CoreLightFrame;
  view: LiveView;
  time: number;
}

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
}

interface LiveRoom {
  draw: (frame: LiveFrame, room: CoreRoom, hour: number) => boolean;
  rest: () => void;
}

interface RoomState {
  index: number;
  words: Uint16Array | null;
  seen: Uint16Array | null;
  colors: Uint16Array | null;
  before: PastRoom | null;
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

interface LivePlaces {
  list: () => readonly LivePlace[];
  area: () => number;
  follow: (project: ShadowCastingProject, core: CoreLightFrame, how: { time: number; isHurry: boolean }) => void;
  clear: () => void;
}

interface RoomParts {
  room: CoreRoom;
  hour: number;
  state: RoomState;
  mixed: MixedLights;
}

interface OutsideParts {
  state: LiveState;
  places: readonly LivePlace[];
  mixed: MixedLights;
}

interface Outside {
  renderer: ShadowRenderer;
  arrival: Arrival;
  places: LivePlaces;
  state: LiveState;
}

type Story = Record<'isRaining' | 'hasPendant', boolean> & { stage: number };

export type {
  Arrival, ComingPlace, LitWhere, LiveFrame, LivePlace, LivePlaces, LiveRoom, LiveScene, LiveState, Outside, OutsideParts, RoomParts, RoomState, ShadowRenderer, Story,
};
