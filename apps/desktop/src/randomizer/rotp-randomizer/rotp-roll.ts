/* @layer renderer-app @kind logic */
import type { Placement } from '@rotp/randomizer';
import type { RandomizerProfileConfig, RollContext, RollOutcome } from '@drizztdourden08/brock-randomizer';
import { GBA_FILES_MISSING, gbaFilesMissing } from '@app/game/seed-gba';
import { PALACE_FILES_MISSING, palaceFilesMissing } from '@app/game/seed-palace';
import { LocalizedError } from '@app/storage/localized-error';
import { rollLocalSeed } from '../roll/roll-local-seed';
import { rollArchipelia } from './rotp-roll-archipelia';

const rollRotpPlacement = async (config: RandomizerProfileConfig, ctx: RollContext): Promise<RollOutcome<Placement>> => {
  if (await palaceFilesMissing(config)) throw new LocalizedError(PALACE_FILES_MISSING);
  if (await gbaFilesMissing(config)) throw new LocalizedError(GBA_FILES_MISSING);
  return ctx.mode === 'archipelia' ? rollArchipelia(config, ctx) : rollLocalSeed(config, ctx.create?.signal);
};

export { rollRotpPlacement };
