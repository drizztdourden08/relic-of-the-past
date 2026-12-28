/* @layer bridge-wasm @kind types */
import type { EmscriptenModule } from '@rotp/game-core';
import type { RoomPatchRecord, ScreenId, SpriteTargetRecord } from '@rotp/game-data';
import type { OrderedSpritePack, SpriteRefusal } from '@rotp/packs';
import type { ManualSaveFailure } from '../save-studio-build';
import type { BuiltGameSprites } from '../sprite-packs';

type PreviewSprites = Pick<BuiltGameSprites, 'table' | 'patches' | 'refusals'>;

type PreviewFrame = { width: number; height: number; rgba: Uint8ClampedArray<ArrayBuffer> };

type FrameBox = { left: number; top: number; right: number; bottom: number };

type RoomPatchArt = { game: PreviewFrame; patched: PreviewFrame };

type PreviewRequest = {
  romFile: string;
  target: SpriteTargetRecord | null;
  screens: readonly ScreenId[];
  packs: readonly OrderedSpritePack[];
};

type PreviewReach = { screen: ScreenId; found: boolean };

type PreviewSession = {
  place: PreviewReach;
  refusals: readonly SpriteRefusal[];
  step: (frames: number, buttons?: number) => PreviewFrame | null;
  showPacks: (packs: readonly OrderedSpritePack[]) => Promise<void>;
  showPatches: (patches: RoomPatchRecord[]) => void;
  startAgain: () => PreviewReach | null;
  stop: () => void;
};

type PreviewFailure = Extract<ManualSaveFailure, 'no-assets' | 'core-failed' | 'empty-file' | 'never-in-play' | 'place-refused'>;

type PreviewResult = { ok: true; session: PreviewSession } | { ok: false; failure: PreviewFailure; detail?: string };

type PreviewPlace = Pick<PreviewRequest, 'target' | 'screens'> & { module: EmscriptenModule };

export type {
  FrameBox, PreviewFailure, PreviewFrame, PreviewPlace, PreviewReach, PreviewRequest, PreviewResult, PreviewSession,
  PreviewSprites, RoomPatchArt,
};
