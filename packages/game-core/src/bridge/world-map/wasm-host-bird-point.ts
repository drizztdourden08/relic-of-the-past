/* @layer bridge-wasm @kind logic */
import { voidCall } from '../wasm-call';
import { landingPlace } from './landing-place';
import type { OutdoorPlace } from './world-map-facts.type';

const wasmHostBirdPoint = (landing: number, side: OutdoorPlace['side']): void =>
  voidCall('WasmHostBirdPoint', { argTypes: ['number'], args: [landingPlace(landing, side)] });

export { wasmHostBirdPoint };
