/* @layer packages @kind logic */
import { OWN_SWITCHES, SLOT, WRITE_PLACE, WRITE_VALUE_SHIFT } from './exchange.constants';

const applyWrites = (exchange: Int32Array, game: Uint8Array): void => {
  const last = SLOT.firstWrite + (exchange[SLOT.writes] ?? 0);
  for (let slot = SLOT.firstWrite; slot < last; slot += 1) {
    const write = exchange[slot] ?? 0;
    const at = write & WRITE_PLACE;
    if (at < OWN_SWITCHES.first || at > OWN_SWITCHES.last) game[at] = write >>> WRITE_VALUE_SHIFT;
  }
};

export { applyWrites };
