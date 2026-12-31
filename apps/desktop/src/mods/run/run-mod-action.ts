/* @layer renderer-app @kind logic */
import type { FoundMod, ModAction } from '@rotp/mods';
import { openModPage } from './open-mod-page';
import { runningMods } from './running-mods';

const runModAction = (mod: FoundMod, { id, opens }: ModAction): void => {
  if (opens === undefined) runningMods.get(mod.id)?.box?.tell({ kind: 'action', id });
  else openModPage(mod, opens);
};

export { runModAction };
