/* @layer bridge-wasm @kind logic */
import { GBA_ENTRIES, gbaSlotByte, gbaValueOf } from '@rotp/features';
import type { GameSettings, GbaEntry } from '@rotp/features';
import { seedGbaState } from './seed-gba-state';

const valueInPlay = (settings: GameSettings, entry: GbaEntry) =>
  (entry.seeds === 'seed' && seedGbaState.values !== null ? seedGbaState.values[entry.id] : gbaValueOf(settings, entry));

const gbaSlotBytes = (settings: GameSettings): readonly (readonly [slot: number, byte: number])[] =>
  GBA_ENTRIES.flatMap((entry) => (entry.slot === null ? [] : [[
    entry.slot,
    settings.vanillaSafe ? 0 : gbaSlotByte(entry.control, valueInPlay(settings, entry)),
  ] as const]));

export { gbaSlotBytes };
