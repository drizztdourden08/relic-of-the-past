/* @layer renderer-app @kind logic */
import type { Placement } from '@rotp/randomizer';
import type { RandomizerProfileConfig, RollContext, RollOutcome } from '@drizztdourden08/brock-randomizer';
import { rollLocalSeed } from '../roll/roll-local-seed';
import { rollArchipelia } from './rotp-roll-archipelia';

const rollRotpPlacement = (config: RandomizerProfileConfig, ctx: RollContext): Promise<RollOutcome<Placement>> =>
  ctx.mode === 'archipelia' ? rollArchipelia(config, ctx) : rollLocalSeed(config, ctx.create?.signal);

export { rollRotpPlacement };
