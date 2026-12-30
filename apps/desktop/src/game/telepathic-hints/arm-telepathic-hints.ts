/* @layer bridge-wasm @kind logic */
import { log } from '../../log-bus';
import { getModule } from '@rotp/game-core';
import { setTelepathicHintsActive } from '../item-power';
import { clearTelepathicHints } from './clear-telepathic-hints';
import { ANY_ROOM } from './telepathic-hints.constants';
import type { HintMessageArm } from '@rotp/randomizer';

const armTelepathicHints = (lines: readonly HintMessageArm[]): void => {
  const hints = lines.filter(({ vanillaId }) => vanillaId >= 0);
  clearTelepathicHints();
  if (hints.length === 0) return;
  const mod = getModule();
  if (!mod) {
    log.error('[Randomizer] armTelepathicHints called with no active module');
    return;
  }
  const armed = hints.filter(({ vanillaId, messageId, room = ANY_ROOM }) =>
    mod.ccall('WasmAddTelepathicHint', 'number', ['number', 'number', 'number'], [vanillaId, messageId, room]) === 1);
  setTelepathicHintsActive(armed.length > 0);
  if (armed.length === hints.length) log.randomizer(`[Randomizer] Seed lines for hints and givers: ${armed.length} armed`);
  else log.error(`[Randomizer] Seed lines for hints and givers: ${hints.length - armed.length} refused`);
};

export { armTelepathicHints };
