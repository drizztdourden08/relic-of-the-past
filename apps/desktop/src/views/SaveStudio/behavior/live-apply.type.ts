/* @layer renderer-components @kind types */
import type { SaveDraft } from '@rotp/game-core';
import type { LiveState } from '@app/game/save-studio-live';
import type { SlotRef } from '../SaveStudio.type';

type LiveOffer = LiveState | 'other-file' | 'idle';

interface LiveRead {
  offer: LiveOffer;
  key: string | null;
  block: Uint8Array | null;
}

interface LiveFile extends LiveRead {
  refresh: () => void;
}

interface LiveFileParams {
  selected: SlotRef | null;
  locked: boolean;
}

type LiveOutcome = { ok: true; bytes: number } | { ok: false; reason: string };

interface LiveApplyParams {
  target: SlotRef | null;
  draft: SaveDraft | null;
  live: LiveFile;
}

interface LiveApply {
  offer: LiveOffer;
  bytes: number;
  outcome: LiveOutcome | null;
  apply: () => void;
}

export type { LiveApply, LiveApplyParams, LiveFile, LiveFileParams, LiveOffer, LiveOutcome, LiveRead };
