/* @layer bridge-wasm @kind logic */
import { log } from '../../log-bus';
import { getModule } from '@rotp/game-core';
import { setTelepathicHintsActive } from '../item-power';
import { clearTelepathicHints } from './clear-telepathic-hints';
import type { HintMessageArm } from '@rotp/randomizer';

const armTelepathicHints = (hints: readonly HintMessageArm[]): void => {
  clearTelepathicHints();
  if (hints.length === 0) return;
  const mod = getModule();
  if (!mod) {
    log.error('[Randomizer] armTelepathicHints called with no active module');
    return;
  }
  const armed = hints.filter(({ vanillaId, messageId }) =>
    mod.ccall('WasmAddTelepathicHint', 'number', ['number', 'number'], [vanillaId, messageId]) === 1);
  setTelepathicHintsActive(armed.length > 0);
  if (armed.length === hints.length) log.randomizer(`[Randomizer] Telepathic hints: ${armed.length} lines armed`);
  else log.error(`[Randomizer] Telepathic hints: ${hints.length - armed.length} line(s) refused`);
};

export { armTelepathicHints };
