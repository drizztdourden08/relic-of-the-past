/* @layer bridge-wasm @kind logic */
import { callWhenRunning } from '../../../bridge/wasm-call';
import { ALL_FIGURES } from './joined-rooms.constants';

const ownFigures = (): number => callWhenRunning<number>(ALL_FIGURES, (mod) => mod.ccall('WasmFluidOwnFigures', 'number', [], []));

export { ownFigures };
