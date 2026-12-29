/* @layer bridge-wasm @kind logic */
import { voidCall } from '../wasm-call';
import type { WantedMaps } from './wanted-maps.type';

const wasmHostMapSetWanted = ({ dungeon, world }: WantedMaps): void =>
  voidCall('WasmHostMapSetWanted', { argTypes: ['number', 'number'], args: [dungeon ? 1 : 0, world ? 1 : 0] });

export { wasmHostMapSetWanted };
