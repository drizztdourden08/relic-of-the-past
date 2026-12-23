/* @layer bridge-wasm @kind logic */
import { coreNumberCall } from './core-number-call';
import {
  FACINGS, NO_SUGGESTION, REFUSAL_REASONS, RESULT_BYTES, TELEPORT_ADVICE, TELEPORT_CODE,
} from './dev-tools.constants';
import type { DevCore, TeleportReport } from './dev-tools.type';

const UNKNOWN_ADVICE = 'unknown code: read rotp_game_state';

const closedReport = (code: number): TeleportReport => ({
  ok: false,
  code,
  advice: TELEPORT_ADVICE[code] ?? UNKNOWN_ADVICE,
  framesRun: 0,
  world: { x: 0, y: 0 },
  inArea: { x: 0, y: 0 },
  suggestion: null,
  reason: null,
  layer: 'upper',
  facing: 'down',
  module: 0,
  submodule: 0,
  indoors: false,
  darkWorld: false,
  index: 0,
  areaSize: { width: 0, height: 0 },
  areaOrigin: { x: 0, y: 0 },
});

const readTeleportReport = (core: DevCore, code: number): TeleportReport => {
  const ptr = coreNumberCall(core, 'WasmDevTeleportResult');
  if (!ptr) return closedReport(code);
  const bytes = core.HEAPU8.subarray(ptr, ptr + RESULT_BYTES);
  const u16 = (at: number): number => (bytes[at] ?? 0) | ((bytes[at + 1] ?? 0) << 8);
  const hasSuggestion = u16(12) !== NO_SUGGESTION && u16(14) !== NO_SUGGESTION;
  return {
    ok: code === TELEPORT_CODE.ok,
    code,
    advice: TELEPORT_ADVICE[code] ?? UNKNOWN_ADVICE,
    framesRun: u16(2),
    world: { x: u16(4), y: u16(6) },
    inArea: { x: u16(8), y: u16(10) },
    suggestion: hasSuggestion ? { x: u16(12), y: u16(14) } : null,
    reason: REFUSAL_REASONS[u16(16)] ?? null,
    layer: u16(18) ? 'lower' : 'upper',
    facing: FACINGS[u16(20)] ?? 'down',
    module: u16(22),
    submodule: u16(24),
    indoors: u16(26) !== 0,
    darkWorld: u16(38) !== 0,
    index: u16(28),
    areaSize: { width: u16(30), height: u16(32) },
    areaOrigin: { x: u16(34), y: u16(36) },
  };
};

export { readTeleportReport };
