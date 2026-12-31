/* @layer packages @kind logic */
import type { EmscriptenModule } from '../../types';
import { MOST_MOVES, MOVE_WORDS, WORD_BYTES } from './mod-moves.constants';

const modMoveList = (mod: EmscriptenModule): ((moves: readonly (readonly number[])[]) => void) => {
  let at = 0;
  return (moves) => {
    at ||= mod.ccall('WasmGetModMoves', 'number', [], []);
    if (at === 0) return;
    const list = new Int32Array(mod.HEAPU8.buffer, at, 1 + MOST_MOVES * MOVE_WORDS);
    const first = list[0] ?? 0;
    const taken = moves.slice(0, MOST_MOVES - first);
    taken.forEach((move, index) => { list.set(move, 1 + (first + index) * MOVE_WORDS); });
    list[0] = first + taken.length;
  };
};

export { modMoveList };
