/* @layer bridge-wasm @kind logic */
import { numberCall } from '../wasm-call';
import { BIRD_PLACES, STAY } from './world-map-facts.constants';
import type { OutdoorPlace } from './world-map-facts.type';

const wasmHostBirdChoose = (landing: number | null, side: OutdoorPlace['side'] = 'light'): boolean => {
  const place = landing === null ? STAY : landing - 1 + (side === 'dark' ? BIRD_PLACES : 0);
  return numberCall('WasmHostBirdChoose', 0, { argTypes: ['number'], args: [place] }) !== 0;
};

export { wasmHostBirdChoose };
