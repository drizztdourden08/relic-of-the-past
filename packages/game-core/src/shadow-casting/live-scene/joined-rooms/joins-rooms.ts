/* @layer bridge-wasm @kind logic */
import { callWhenRunning } from '../../../bridge/wasm-call';
import { ROOMS_PART } from './joined-rooms.constants';

const joinsRooms = (): boolean => (callWhenRunning<number>(0, (mod) => mod.ccall('WasmFluidParts', 'number', [], [])) & ROOMS_PART) !== 0;

export { joinsRooms };
