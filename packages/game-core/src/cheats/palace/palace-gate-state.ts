/* @layer bridge-wasm @kind logic */
import { numberCall } from '../../bridge/wasm-call';
import { liveSettingsState } from '../../live-settings/live-settings-state';
import type { PalaceGateState } from '../cheats.type';
import { PALACE_GATE_UNKNOWN } from '../cheats.constants';

const palaceGateState = (): PalaceGateState => {
  if (!liveSettingsState.extraDungeon) return 'no-palace';
  const open = numberCall('WasmGetPalaceGateOpen', PALACE_GATE_UNKNOWN, { argTypes: [], args: [] });
  if (open === PALACE_GATE_UNKNOWN) return 'unavailable';
  return open === 1 ? 'open' : 'closed';
};

export { palaceGateState };
