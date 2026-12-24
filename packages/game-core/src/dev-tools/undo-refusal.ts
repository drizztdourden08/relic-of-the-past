/* @layer bridge-wasm @kind logic */
import { devTeleport } from './dev-teleport';
import type { DevCore, TeleportOutcome } from './dev-tools.type';
import { UNDO_STATE_SLOT } from './refusal-undo.constants';

const isInPlay = (core: DevCore, waitFrames: number | undefined): boolean =>
  devTeleport.playState(core).ok || (waitFrames !== undefined && waitFrames > 0 && devTeleport.wait(core, waitFrames).ok);

const undoRefusal = <Outcome extends TeleportOutcome>(core: DevCore, work: () => Outcome, waitFrames?: number): Outcome => {
  if (!isInPlay(core, waitFrames)) return work();
  core.ccall('WasmSaveState', null, ['number'], [UNDO_STATE_SLOT]);
  const outcome = work();
  if (outcome.ok || !outcome.report) return outcome;
  core.ccall('WasmLoadState', null, ['number'], [UNDO_STATE_SLOT]);
  const { code, advice, reason, suggestion, framesRun } = outcome.report;
  return { ...outcome, report: { ...devTeleport.playState(core), ok: false, code, advice, reason, suggestion, framesRun } };
};

export { undoRefusal };
