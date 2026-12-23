/* @layer renderer-components @kind types */
import type { SaveDraft } from '@rotp/game-core';
import type { LiveState } from '@app/game/save-studio-live';
import type { SlotRef } from '../SaveStudio.type';

/**
 * What the running game offers for the selected file: 'idle' when its profile does not run,
 * 'other-file' when the game plays another file of the profile, else the game's own state.
 */
type LiveOffer = LiveState | 'other-file' | 'idle';

/** One read of the running game for a file: the offer, and the file's block in memory when it is in play. */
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
