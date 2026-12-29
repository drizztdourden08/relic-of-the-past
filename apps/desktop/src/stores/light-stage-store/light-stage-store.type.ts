/* @layer renderer-stores @kind types */
type StageTool = 'select' | 'object' | 'tiles' | 'outline' | 'ground' | 'lamp';
type StagePicture = 'light' | 'plain' | 'height';
type GroundMode = 'brush' | 'fill' | 'slope' | 'erase';

type StageSelection =
  | { kind: 'object'; object: string; place: string }
  | { kind: 'placed'; ids: string[] }
  | { kind: 'lamp'; id: string };

interface GroundBrush {
  mode: GroundMode;
  level: number;
  size: number;
}

interface LightStageStore {
  tool: StageTool;
  picture: StagePicture;
  selection: StageSelection | null;
  part: string | null;
  placing: string | null;
  brush: GroundBrush;
  outlineInside: boolean;
  isGridShown: boolean;
  isOpenShown: boolean;
  view: { left: number; top: number; zoom: number };
  setTool: (tool: StageTool) => void;
  setPicture: (picture: StagePicture) => void;
  select: (selection: StageSelection | null, part?: string | null) => void;
  setPart: (part: string | null) => void;
  setPlacing: (object: string | null) => void;
  setBrush: (patch: Partial<GroundBrush>) => void;
  setOutlineInside: (isInside: boolean) => void;
  toggleGrid: () => void;
  toggleOpen: () => void;
  setView: (view: LightStageStore['view']) => void;
}

export type { GroundBrush, GroundMode, LightStageStore, StagePicture, StageSelection, StageTool };
