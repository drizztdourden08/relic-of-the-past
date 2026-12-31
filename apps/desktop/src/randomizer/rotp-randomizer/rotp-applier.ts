/* @layer renderer-app @kind logic */
import { baselineEntriesOf, scoutedTextsState } from '@rotp/randomizer';
import type { DeliveryAction, Placement } from '@rotp/randomizer';
import type { SeedApplier } from '@drizztdourden08/brock-randomizer/session';
import { logLocalArmed } from '@app/game/randomizer-client/local-armed-log';
import { localStats } from '@app/game/randomizer-client/session-store/local-stats';
import { suppressSink } from '@app/game/randomizer-client/location-poller';
import { loadReceiptVoice } from '@app/game/randomizer-client/receipt-voice';
import { noteRoomPlacement } from '@app/game/randomizer-client/room-record';
import { armSessionFromPlacement } from '@app/game/randomizer-client/session-start';
import { noteArmed } from '@app/game/race-proof/note-armed';
import { disarmSession } from '@app/game/randomizer-client/session-stop';
import { seedRun } from '@app/game/room-seed/seed-run';
import { armedSeedOf } from './armed-seed-of';
import { rotpApForeignHooks } from './rotp-ap-foreign';
import { rotpApGrantedInWorld } from './rotp-ap-granted-in-world';

const rotpApplier: SeedApplier<Placement, DeliveryAction> = {
  apply: async (placement, ctx) => {
    const foreign = await rotpApForeignHooks(placement, ctx);
    const voice = await loadReceiptVoice(ctx.tag);
    const armed = await armSessionFromPlacement(placement, ctx.tag, { reporter: ctx, voice, ...foreign });
    noteArmed();
    if (!armed.ok) {
      return { ok: false, refusal: `${armed.plan.errors.length} plan errors`, counts: { ...armed.plan.counts } };
    }
    suppressSink.current = ctx.suppress;
    if (ctx.foreign === undefined) {
      localStats.current = armed.plan.counts;
      logLocalArmed(armed.plan.counts);
      return { ok: true, armed: armedSeedOf(armed) };
    }
    seedRun.isArmed = true;
    noteRoomPlacement(placement);
    scoutedTextsState.active = armed.receiptTexts;
    const seed = armedSeedOf({ ...armed, pollEntries: [...armed.pollEntries, ...baselineEntriesOf(armed.plan)] });
    return { ok: true, armed: { ...seed, serverGrants: rotpApGrantedInWorld(armed.plan) } };
  },
  revert: disarmSession,
};

export { rotpApplier };
