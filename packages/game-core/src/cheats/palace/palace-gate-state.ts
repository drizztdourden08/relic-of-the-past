/* @layer bridge-wasm @kind logic */
import { numberCall } from '../../bridge/wasm-call';
import { palaceInPlay } from '../../seed-palace';
import { liveSettingsNow } from '../../live-settings/live-settings-now';
import type { PalaceGateState } from '../cheats.type';
import { PALACE_GATE_UNKNOWN } from '../cheats.constants';

const palaceGateState = (): PalaceGateState => {
  const settings = liveSettingsNow();
  if (settings === null || !palaceInPlay(settings)) return 'no-palace';
  const open = numberCall('WasmGetPalaceGateOpen', PALACE_GATE_UNKNOWN, { argTypes: [], args: [] });
  if (open === PALACE_GATE_UNKNOWN) return 'unavailable';
  return open === 1 ? 'open' : 'closed';
};

export { palaceGateState };
