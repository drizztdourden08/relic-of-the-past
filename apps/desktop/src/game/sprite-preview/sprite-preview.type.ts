/* @layer bridge-wasm @kind types */
import type { EmscriptenModule } from '@rotp/game-core';
import type { ScreenId, SpriteTargetRecord } from '@rotp/game-data';
import type { OrderedSpritePack } from '@rotp/packs';
import type { ManualSaveFailure } from '../save-studio-build';
import type { BuiltGameSprites } from '../sprite-packs';

type PreviewSprites = Pick<BuiltGameSprites, 'table' | 'patches'>;

type PreviewFrame = { width: number; height: number; rgba: Uint8ClampedArray<ArrayBuffer> };

type PreviewRequest = {
  romFile: string;
  target: SpriteTargetRecord;
  packs: readonly OrderedSpritePack[];
  screen?: ScreenId;
};

type PreviewReach = { screen: ScreenId; found: boolean };

type PreviewSession = {
  place: PreviewReach;
  step: (frames: number, buttons?: number) => PreviewFrame | null;
  showPacks: (packs: readonly OrderedSpritePack[]) => Promise<void>;
  startAgain: () => PreviewReach | null;
  stop: () => void;
};

type PreviewFailure = Extract<ManualSaveFailure, 'no-assets' | 'core-failed' | 'empty-file' | 'never-in-play' | 'place-refused'>;

type PreviewResult = { ok: true; session: PreviewSession } | { ok: false; failure: PreviewFailure; detail?: string };

type PreviewPlace = { module: EmscriptenModule; target: SpriteTargetRecord; screens: readonly ScreenId[] };

export type {
  PreviewFailure, PreviewFrame, PreviewPlace, PreviewReach, PreviewRequest, PreviewResult, PreviewSession, PreviewSprites,
};
