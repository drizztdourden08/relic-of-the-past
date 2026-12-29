/* @layer bridge-wasm @kind types */
import type { ShadowCastingProject, ShadowMood } from '../../shadow-casting-types';
import type { CoreLightFrame } from '../core-frame';
import type { ShadowRenderer } from '../renderer';

interface LiveView {
  picture: HTMLCanvasElement;
  left: number;
  top: number;
  width: number;
  height: number;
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
  area: number;
  words: Uint16Array | null;
  project: ShadowCastingProject | null;
  strength: number;
  mood: ShadowMood | null;
  lastTime: number;
  sinceLook: number;
}

type Story = Record<'isRaining' | 'hasPendant', boolean> & { stage: number };

export type { LiveFrame, LiveScene, LiveState, ShadowRenderer, Story };
