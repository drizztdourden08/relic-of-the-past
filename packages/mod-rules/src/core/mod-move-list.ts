/* @layer packages @kind logic */
import { MOST_MOVES, MOST_WAITING, MOVE_WORDS, WAITING_AT, WAITS } from './mod-moves.constants';
import type { RulesCore } from './rules-core.type';

const kindsIn = (list: Int32Array, count: number): number[] => Array.from({ length: count }, (_, index) => list[1 + index * MOVE_WORDS] ?? 0);

const waitsOf = (kinds: readonly number[]): number => kinds.filter((kind) => (kind & WAITS) !== 0).length;

const modMoveList = (mod: RulesCore): ((moves: readonly (readonly number[])[]) => number) => {
  let at = 0;
  return (moves) => {
    at ||= Number(mod.ccall('WasmGetModMoves', 'number', [], []));
    if (at === 0) return moves.length;
    const list = new Int32Array(mod.HEAPU8.buffer, at, WAITING_AT + 1);
    const first = list[0] ?? 0;
    let room = MOST_WAITING - (list[WAITING_AT] ?? 0) - waitsOf(kindsIn(list, first));
    const taken = moves.filter(([kind = 0]) => (kind & WAITS) === 0 || room-- > 0).slice(0, MOST_MOVES - first);
    taken.forEach((move, index) => { list.set(move, 1 + (first + index) * MOVE_WORDS); });
    list[0] = first + taken.length;
    return moves.length - taken.length;
  };
};

export { modMoveList };
