/* @layer bridge-wasm @kind logic */
import { pushBytes } from '../bridge/wasm-call';
import type { EmscriptenModule } from '../types';
import { clearMazeField } from './clear-maze-field';
import { encodeMazeEntries } from './encode-maze-entries';
import type { MazeField } from './maze-field.type';

const setMazeField = (mod: EmscriptenModule, { tiles, finds, moves, clockSteps, onlyInTime, again }: MazeField): boolean => {
  clearMazeField(mod);
  const people = new Uint8Array(moves.flatMap(({ type, from, to }) => [type, ...from, ...to]));
  const taken = pushBytes(mod, 'WasmSetMazeFinds', encodeMazeEntries(finds))
    && pushBytes(mod, 'WasmSetMazeMoves', people)
    && pushBytes(mod, 'WasmSetMazeTiles', encodeMazeEntries(tiles));
  if (!taken) {
    clearMazeField(mod);
    return false;
  }
  mod.ccall('WasmSetMazeRace', null, ['number', 'number', 'number'], [clockSteps, onlyInTime ? 1 : 0, again ? 1 : 0]);
  return true;
};

export { setMazeField };
