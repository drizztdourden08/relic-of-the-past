/* @layer bridge-wasm @kind types */
import type { EmscriptenModule, Facing, NormalSaveInfo, OpenWorldSwitch, SramSlot, TeleportReport } from '@rotp/game-core';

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

interface StateRequest {
  sram: Uint8Array;
  slot: SramSlot;
  place: ManualSavePlace;
  profileId: string;
  openWorld?: readonly OpenWorldSwitch[];
}

interface ManualSaveRequest extends StateRequest {
  name: string;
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
  BuilderCore, BuiltState, ManualSaveFailure, ManualSavePlace, ManualSaveRefusal, ManualSaveRequest, ManualSaveResult, StateRequest,
};
