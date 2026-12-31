/* @layer bridge-wasm @kind logic */
import type { GameSettings } from '@rotp/features';
import { callIfExported } from '../live-settings/call-if-exported';
import type { EmscriptenModule } from '../types';
import { gbaSlotBytes } from './gba-slot-bytes';

const pushGbaOptions = (mod: EmscriptenModule, settings: GameSettings): void => {
  callIfExported(() => {
    gbaSlotBytes(settings).forEach(([slot, byte]) => { mod.ccall('WasmSetHandheldOption', null, ['number', 'number'], [slot, byte]); });
  });
};

export { pushGbaOptions };
