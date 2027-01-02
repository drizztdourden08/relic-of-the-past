/* @layer bridge-wasm @kind logic */
import { numberCall } from '../wasm-call';
import { landingPlace } from './landing-place';
import { STAY } from './world-map-facts.constants';
import type { OutdoorPlace } from './world-map-facts.type';

const wasmHostBirdChoose = (landing: number | null, side: OutdoorPlace['side'] = 'light'): boolean =>
  numberCall('WasmHostBirdChoose', 0, { argTypes: ['number'], args: [landing === null ? STAY : landingPlace(landing, side)] }) !== 0;

export { wasmHostBirdChoose };
