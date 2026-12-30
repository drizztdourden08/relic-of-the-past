/* @layer bridge-wasm @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { toast } from '@drizztdourden08/tessera/composites';
import type { SeedTable } from '@rotp/game-core';
import { log } from '@app/log-bus';
import { textOf } from '@app/shell/text-bridge';
import { SEED_REFUSED_TOAST_ID, TABLE_NAMES } from './seed-refusals.constants';

const tellSeedRefusals = (refused: readonly SeedTable[]): void => {
  toast.dismiss(SEED_REFUSED_TOAST_ID);
  if (refused.length === 0) return;
  log.error(`[Randomizer] The core refused a part of the seed: ${refused.join(', ')}`);
  const tables = refused.map((table) => textOf(TABLE_NAMES[table])).join(', ');
  toast({ id: SEED_REFUSED_TOAST_ID, message: textOf(msg('views-game-session:seedRefused.message', { tables })), variant: 'danger', duration: 0 });
};

export { tellSeedRefusals };
