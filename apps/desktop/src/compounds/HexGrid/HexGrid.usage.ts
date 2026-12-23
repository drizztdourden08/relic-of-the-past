/* @layer renderer-app @kind data */
import type { ComponentUsage } from '@drizztdourden08/tessera';

const usage = {
  job: 'A block of bytes as hex pairs, sixteen to a row under column heads, drawn only where in view, where a byte is picked and typed over.',
  useWhen: ['The Raw tab of the Save Studio, over the bytes of one save file.', 'Any view that shows memory or a file byte by byte.'],
  avoidWhen: [{ case: 'Named values with a type and a unit.', use: 'DataTable' }],
  rules: [
    'Pass bytes and, to underline what changed, base: the same bytes before the edits.',
    'tintOf returns a tag colour for a byte or null; what a colour means belongs to the caller, so draw a HexLegend beside the grid.',
    'selected is an offset; onSelect follows the click and the arrow keys.',
    'Two hex digits typed on a byte call onEdit once with the new value; the grid never changes bytes itself.',
    'locked and readOnly refuse typing; dimmed draws a byte faint; marked outlines the bytes the caller flags.',
    'Size the grid from its parent: it fills the height of its box and scrolls inside it.',
  ],
  a11y: [
    'The grid is a grid of cells with one tab stop; the arrows, Home, End and the page keys move between bytes.',
    'A picked byte says it is selected, and a byte that refuses typing says it is read only.',
  ],
  example: `import { HexGrid } from '@app/compounds/HexGrid';

const Bytes = ({ bytes, picked, pick, edit }: { bytes: Uint8Array; picked: number | null; pick: (at: number) => void; edit: (at: number, value: number) => void }) => (
  <HexGrid label="Bytes" bytes={bytes} selected={picked} onSelect={pick} onEdit={edit} />
);
`,
  propsHash: '0000000000000000',
} satisfies ComponentUsage;

export { usage };
