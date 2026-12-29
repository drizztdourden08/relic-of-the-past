/* @layer bridge-wasm @kind logic */
import { getModule } from '@rotp/game-core';
import { VANILLA_MEDALLIONS } from '@rotp/randomizer';
import type { MedallionAsked, Placement } from '@rotp/randomizer';
import { logSeedSecret } from '@app/game/race/log-seed-secret';
import { setSeedTableActive } from '../item-power';
import { ASKS, ASKS_ORIGINAL } from './medallion-gates.constants';

const entryOf = (asked: MedallionAsked, original: MedallionAsked): number => (asked === original ? ASKS_ORIGINAL : ASKS[asked]);

const armMedallionGates = ({ medallions, hideMedallionSigns = false }: Pick<Placement, 'hideMedallionSigns' | 'medallions'>): void => {
  const mod = getModule();
  if (!mod) return;
  const mire = entryOf(medallions.mire, VANILLA_MEDALLIONS.mire);
  const turtleRock = entryOf(medallions.turtleRock, VANILLA_MEDALLIONS.turtleRock);
  mod.ccall('WasmSetMedallionGates', 'number', ['number', 'number', 'number'], [mire, turtleRock, hideMedallionSigns ? 1 : 0]);
  setSeedTableActive('medallions', mire !== ASKS_ORIGINAL || turtleRock !== ASKS_ORIGINAL || hideMedallionSigns);
  logSeedSecret(`[Randomizer] Medallion gates armed: ${mire}, ${turtleRock}, pictures ${hideMedallionSigns ? 'hidden' : 'shown'}`);
};

export { armMedallionGates };
