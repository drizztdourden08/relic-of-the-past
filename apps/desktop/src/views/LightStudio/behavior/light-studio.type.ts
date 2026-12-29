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

type KnownObjects = Pick<StudioModel, 'project' | 'objects'>;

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

interface SideFrame {
  points: SidePoint[];
  scale: number;
  left: number;
  ground: number;
  long: number;
}

type LampPlace = ObjectLamp & { owner: string | null };

export type { AreaShot, KnownObjects, LampPlace, PartHandle, PickedPart, SideFrame, SidePoint, StageInk, StagePoint, StageView, StudioModel };
