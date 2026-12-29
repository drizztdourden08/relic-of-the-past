/* @layer bridge-wasm @kind logic */
import { numberCall } from '../../bridge/wasm-call';
import { extraDungeonOn } from '@rotp/features';
import { liveSettingsNow } from '../../live-settings/live-settings-now';
import type { PalaceGateState } from '../cheats.type';
import { PALACE_GATE_UNKNOWN } from '../cheats.constants';

const palaceGateState = (): PalaceGateState => {
  const settings = liveSettingsNow();
  if (settings === null || !extraDungeonOn(settings)) return 'no-palace';
  const open = numberCall('WasmGetPalaceGateOpen', PALACE_GATE_UNKNOWN, { argTypes: [], args: [] });
  if (open === PALACE_GATE_UNKNOWN) return 'unavailable';
  return open === 1 ? 'open' : 'closed';
};

export { palaceGateState };
