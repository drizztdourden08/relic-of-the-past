/* @layer bridge-wasm @kind logic */
import { teleportTo } from '@rotp/game-core';
import type { EmscriptenModule, SramSlot } from '@rotp/game-core';
import * as assetsStore from '../../storage/assets-store';
import * as profileStore from '../../storage/profile-store';
import { createNormalSave } from '../../storage/saves-store';
import type { BuiltState, ManualSaveFailure, ManualSavePlace, ManualSaveRequest, ManualSaveResult } from './build.type';
import { bootBuilderCore } from './builder-core';
import { captureState } from './capture-state';
import { enterFile } from './enter-file';
import { withQuietHooks } from './quiet-hooks';

const textOf = (error: unknown): string => (error instanceof Error ? error.message : String(error));

const assetsOf = async (profileId: string): Promise<Uint8Array | ManualSaveFailure> => {
  const profile = (await profileStore.listProfiles()).find(({ id }) => id === profileId);
  if (!profile?.romFile) return 'no-rom';
  const buffer = await assetsStore.loadAssets(profile.romFile);
  return buffer ? new Uint8Array(buffer) : 'no-assets';
};

const stateAt = (module: EmscriptenModule, slot: SramSlot, place: ManualSavePlace): BuiltState => {
  const failure = enterFile(module, slot);
  if (failure) return { ok: false, failure };
  const outcome = teleportTo(module, { ...place, reload: true });
  if (!outcome.ok) return { ok: false, failure: 'place-refused', detail: outcome.error, report: outcome.report };
  const bytes = captureState(module);
  return bytes ? { ok: true, bytes } : { ok: false, failure: 'capture-failed' };
};

const stateOf = async (assets: Uint8Array, { sram, slot, place }: ManualSaveRequest): Promise<BuiltState> => {
  try {
    const core = await bootBuilderCore(assets, sram);
    try {
      return withQuietHooks(() => stateAt(core.module, slot, place));
    } finally {
      core.stop();
    }
  } catch (error) {
    return { ok: false, failure: 'core-failed', detail: textOf(error) };
  }
};

/**
 * Builds a named manual save of file `slot` of the battery image `sram`, with Link standing
 * at `place`. The file is entered and Link is placed in a core made for this one build, which
 * is stopped before the save is written; the running game's core is never used. The save
 * goes to the named saves of `profileId`.
 */
const buildManualSave = async (request: ManualSaveRequest): Promise<ManualSaveResult> => {
  const assets = await assetsOf(request.profileId);
  if (typeof assets === 'string') return { ok: false, failure: assets };
  const built = await stateOf(assets, request);
  if (!built.ok) return built;
  try {
    return { ok: true, save: await createNormalSave(request.profileId, request.name, built.bytes) };
  } catch (error) {
    return { ok: false, failure: 'not-written', detail: textOf(error) };
  }
};

export { buildManualSave };
