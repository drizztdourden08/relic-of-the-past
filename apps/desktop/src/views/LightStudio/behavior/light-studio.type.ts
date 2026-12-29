/* @layer renderer-components @kind types */
import type { AreaPixels, FoundObject, LightScene, ObjectLamp, ShadowCastingProject, ShadowMood, ShadowObject, ShadowPart } from '@rotp/game-core';
import type { OpenPlace } from '@app/light-editing';

interface AreaShot {
  area: number;
  pixels: AreaPixels;
  colors: ImageData;
  picture: HTMLCanvasElement;
}

interface StudioModel {
  shot: AreaShot;
  project: ShadowCastingProject;
  scene: LightScene;
  heights: HTMLCanvasElement;
  objects: FoundObject[];
  open: OpenPlace[];
  mood: ShadowMood | null;
}

interface PickedPart {
  object: ShadowObject;
  part: ShadowPart;
  place: FoundObject | null;
}

interface StagePoint {
  x: number;
  y: number;
}

interface StageView {
  left: number;
  top: number;
  zoom: number;
}

interface PartHandle {
  id: 'n' | 's' | 'e' | 'w' | 'ne' | 'nw' | 'se' | 'sw' | 'front' | 'rise';
  x: number;
  y: number;
}

interface StageInk {
  accent: string;
  quiet: string;
  warning: string;
  text: string;
  shade: string;
}

interface SidePoint {
  back: number;
  up: number;
}

type LampPlace = ObjectLamp & { owner: string | null };

export type { AreaShot, LampPlace, PartHandle, PickedPart, SidePoint, StageInk, StagePoint, StageView, StudioModel };
