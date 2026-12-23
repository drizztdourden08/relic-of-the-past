/* @layer renderer-app @kind data */
import type { ComponentUsage } from '@drizztdourden08/tessera';

const usage = {
  job: 'The bits of one byte or one word as named cells, the highest first, where a press flips one bit.',
  useWhen: ['The Flags tab of the Save Studio, over one room word, one overworld byte or one byte of the event ledger.', 'Any view that edits a value bit by bit and can name each bit.'],
  avoidWhen: [{ case: 'A few on and off settings with no bit position to show.', use: 'Toggle' }],
  rules: [
    'bits is the width of the value: 8 for a byte, 16 for a word.',
    'Pass value and base, the same value before the edits: a bit that differs from base is underlined.',
    'labelOf names a bit from its mask; what a bit means belongs to the caller.',
    'owned marks the bits a record names, so they read apart from the generic ones.',
    'onToggle receives the mask of the pressed bit; the grid never changes the value itself.',
    'readOnly disables every cell.',
  ],
  a11y: [
    'The cells are buttons in one group named by label; each says whether its bit is set.',
    'A cell reads its mask, then the name of the bit.',
  ],
  example: `import { BitGrid } from '@app/compounds/BitGrid';

const Bits = ({ value, base, flip }: { value: number; base: number; flip: (mask: number) => void }) => (
  <BitGrid label="Bits" bits={8} value={value} base={base} labelOf={(mask) => String(mask)} onToggle={flip} />
);
`,
  propsHash: '0000000000000000',
} satisfies ComponentUsage;

export { usage };
