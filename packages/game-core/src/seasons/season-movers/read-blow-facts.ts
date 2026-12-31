/* @layer bridge-wasm @kind logic */
import { callPtr } from '../../bridge/wasm-call';
import { hasCoreExport } from '../../has-core-export';
import { BOMB_SLOTS, BOMB_WORDS, FACT_WORDS } from './season-movers.constants';
import type { BlowFacts } from './season-movers.type';

const readBlowFacts = (): BlowFacts | null => (hasCoreExport('WasmBlowFacts') ? callPtr<BlowFacts>('WasmBlowFacts', ({ HEAPU8 }, pointer) => {
  const words = new Int32Array(HEAPU8.buffer, HEAPU8.byteOffset + pointer, FACT_WORDS.bombs + BOMB_SLOTS * BOMB_WORDS), at = (place: number): number => words[place] ?? 0;
  return {
    link: {
      x: at(FACT_WORDS.x), y: at(FACT_WORDS.y), facing: at(FACT_WORDS.facing), sword: at(FACT_WORDS.sword),
      swingFrame: at(FACT_WORDS.swingFrame), isSpinning: at(FACT_WORDS.isSpinning) !== 0,
    },
    bombs: Array.from({ length: BOMB_SLOTS }, (_, slot) => {
      const first = FACT_WORDS.bombs + slot * BOMB_WORDS;
      return { isOff: at(first) !== 0, x: at(first + 1), y: at(first + 2) };
    }),
  };
}) : null);

export { readBlowFacts };
