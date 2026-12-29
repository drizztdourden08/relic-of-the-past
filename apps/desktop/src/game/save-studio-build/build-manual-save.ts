/* @layer bridge-wasm @kind logic */
import { createNormalSave } from '../../storage/saves-store';
import { buildState } from './build-state';
import type { ManualSaveRequest, ManualSaveResult } from './build.type';
import { textOf } from './text-of';

const buildManualSave = async (request: ManualSaveRequest): Promise<ManualSaveResult> => {
  const built = await buildState(request);
  if (!built.ok) return built;
  try {
    return { ok: true, save: await createNormalSave(request.profileId, request.name, built.bytes) };
  } catch (error) {
    return { ok: false, failure: 'not-written', detail: textOf(error) };
  }
};

export { buildManualSave };
