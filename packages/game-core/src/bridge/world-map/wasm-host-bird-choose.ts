/* @layer bridge-wasm @kind logic */
import { numberCall } from '../wasm-call';
import { BIRD_PLACES, NINTH_LANDING, STAY } from './world-map-facts.constants';
import type { OutdoorPlace } from './world-map-facts.type';

const placeOf = (landing: number, side: OutdoorPlace['side']): number =>
  (landing === NINTH_LANDING.number ? NINTH_LANDING.hostPlace : landing - 1 + (side === 'dark' ? BIRD_PLACES : 0));

const wasmHostBirdChoose = (landing: number | null, side: OutdoorPlace['side'] = 'light'): boolean =>
  numberCall('WasmHostBirdChoose', 0, { argTypes: ['number'], args: [landing === null ? STAY : placeOf(landing, side)] }) !== 0;

export { wasmHostBirdChoose };
