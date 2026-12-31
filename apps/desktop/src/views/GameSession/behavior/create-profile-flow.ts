/* @layer renderer-appshell @kind logic */
import type { CreateProfileOptions, CreateProfileResult } from '@app/profiles/types';
import { askRoom } from '@app/game/room-seed';
import { log } from '@app/log-bus';
import { textOf } from '@app/shell/text-bridge';
import * as profileStore from '@app/storage/profile-store';
import { whyNoSeed } from './why-no-seed';
import { withDeliverable } from './with-deliverable';

const failedRoll = (error: unknown, opts: CreateProfileOptions): CreateProfileResult => {
  const message = error instanceof Error ? error.message : String(error);
  if (opts.signal?.aborted === true) return { success: false, error: message };
  log.error(`Randomizer generation failed: ${message}`);
  const values = opts.randomizer?.options.values ?? {};
  return { success: false, error: error instanceof Error ? whyNoSeed(error, values) : message };
};

const roomRefusal = async ({ randomizer }: CreateProfileOptions): Promise<string | null> => {
  if (randomizer?.mode !== 'online') return null;
  const answer = await askRoom(randomizer);
  return answer.kind === 'refused' ? textOf(answer.why) : null;
};

const runCreateProfileFlow = async (opts: CreateProfileOptions): Promise<CreateProfileResult> => {
  const refusal = await roomRefusal(opts);
  if (refusal !== null) return { success: false, error: refusal };
  try {
    const profile = await profileStore.createProfile(withDeliverable(opts));
    log.app(`Created profile: ${profile.name}`);
    return { success: true, profile };
  } catch (error) {
    if (opts.randomizer?.mode !== 'local') throw error;
    return failedRoll(error, opts);
  }
};

export { runCreateProfileFlow };
