/* @layer bridge-wasm @kind types */
import type { EmscriptenModule, Facing, NormalSaveInfo, SramSlot, TeleportReport } from '@rotp/game-core';

interface BuilderCore {
  module: EmscriptenModule;
  stop: () => void;
}

interface ManualSavePlace {
  screen: string;
  x?: number;
  y?: number;
  unit?: 'px' | 'tile';
  facing?: Facing;
}

interface ManualSaveRequest {
  sram: Uint8Array;
  slot: SramSlot;
  place: ManualSavePlace;
  name: string;
  profileId: string;
}

type ManualSaveFailure =
  | 'no-rom'
  | 'no-assets'
  | 'core-failed'
  | 'empty-file'
  | 'never-in-play'
  | 'place-refused'
  | 'capture-failed'
  | 'not-written';

interface ManualSaveRefusal {
  ok: false;
  failure: ManualSaveFailure;
  detail?: string;
  report?: TeleportReport;
}

type ManualSaveResult = { ok: true; save: NormalSaveInfo } | ManualSaveRefusal;

type BuiltState = { ok: true; bytes: ArrayBuffer } | ManualSaveRefusal;

export type {
  BuilderCore, BuiltState, ManualSaveFailure, ManualSavePlace, ManualSaveRefusal, ManualSaveRequest, ManualSaveResult,
};
