/* @layer bridge-wasm @kind logic */
import { devTeleport, openWorldBits, teleportTo } from '@rotp/game-core';
import type { EmscriptenModule } from '@rotp/game-core';
import * as assetsStore from '../../storage/assets-store';
import * as profileStore from '../../storage/profile-store';
import { SWITCH_FRAMES } from './build.constants';
import type { BuiltState, ManualSaveFailure, StateRequest } from './build.type';
import { bootBuilderCore } from './builder-core';
import { captureState } from './capture-state';
import { enterFile } from './enter-file';
import { withQuietHooks } from './quiet-hooks';
import { textOf } from './text-of';

const assetsOf = async (profileId: string): Promise<Uint8Array | ManualSaveFailure> => {
  const profile = (await profileStore.listProfiles()).find(({ id }) => id === profileId);
  if (!profile?.romFile) return 'no-rom';
  const buffer = await assetsStore.loadAssets(profile.romFile);
  return buffer ? new Uint8Array(buffer) : 'no-assets';
};

const stateAt = (module: EmscriptenModule, { slot, place, openWorld = [] }: StateRequest): BuiltState => {
  const failure = enterFile(module, slot);
  if (failure) return { ok: false, failure };
  if (openWorld.length > 0) {
    module.ccall('WasmSetOpenWorld', null, ['number'], [openWorldBits(openWorld)]);
    devTeleport.runFrames(module, SWITCH_FRAMES);
  }
  const outcome = teleportTo(module, { ...place, reload: true });
  if (!outcome.ok) return { ok: false, failure: 'place-refused', detail: outcome.error, report: outcome.report };
  const bytes = captureState(module);
  return bytes ? { ok: true, bytes } : { ok: false, failure: 'capture-failed' };
};

const stateOf = async (assets: Uint8Array, request: StateRequest): Promise<BuiltState> => {
  try {
    const core = await bootBuilderCore(assets, request.sram);
    try {
      return withQuietHooks(() => stateAt(core.module, request));
    } finally {
      core.stop();
    }
  } catch (error) {
    return { ok: false, failure: 'core-failed', detail: textOf(error) };
  }
};

const buildState = async (request: StateRequest): Promise<BuiltState> => {
  const assets = await assetsOf(request.profileId).catch((): ManualSaveFailure => 'no-assets');
  return typeof assets === 'string' ? { ok: false, failure: assets } : stateOf(assets, request);
};

export { buildState };
