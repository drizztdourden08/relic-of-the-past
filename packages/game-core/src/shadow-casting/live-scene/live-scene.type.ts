/* @layer bridge-wasm @kind types */
import type { ShadowCastingProject, ShadowMood } from '../../shadow-casting-types';
import type { CoreLightFrame } from '../core-frame';
import type { LightScene } from '../height-scene';
import type { ShadowRenderer } from '../renderer';

interface LiveView {
  picture: HTMLCanvasElement;
  left: number;
  top: number;
  width: number;
  height: number;
  drawnBox: readonly [left: number, top: number, right: number, bottom: number];
}

interface LiveFrame {
  project: ShadowCastingProject;
  core: CoreLightFrame;
  view: LiveView;
  time: number;
}

interface LiveScene {
  draw: (frame: LiveFrame) => boolean;
  rest: () => void;
}

interface LiveState {
  strength: number;
  clearness: number;
  mood: ShadowMood | null;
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
  follow: (project: ShadowCastingProject, core: CoreLightFrame) => void;
  clear: () => void;
}

type Story = Record<'isRaining' | 'hasPendant', boolean> & { stage: number };

export type { ComingPlace, LiveFrame, LivePlace, LivePlaces, LiveScene, LiveState, ShadowRenderer, Story };
