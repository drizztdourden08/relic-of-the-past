/* @layer renderer-app @kind data */
import type { ComponentUsage } from '@drizztdourden08/tessera';

const usage = {
  job: 'A grid that picks one pattern for the flying floor tiles. Each cell shows its picture, its name and a short hint.',
  useWhen: ['The player chooses how the flying floor tiles of a dungeon room behave.'],
  avoidWhen: [{ case: 'A choice with no picture.', use: 'Select' }],
  rules: ['Pass every option with its cells in the order the tiles rise.', 'The hint says how hard the pattern is.'],
  a11y: ['The grid is one radio group with arrow keys. Each cell is named by its name and hint.'],
  buildingBlock: true,
  example: `import { FlyingTilesPicker } from '@app/compounds/FlyingTilesPicker';

const Mounted = () => (
  <FlyingTilesPicker
    label="Flying tiles"
    value="dot"
    options={[{ value: 'dot', label: 'Dot', hint: 'Easy', cells: [{ x: 0, y: 0 }] }]}
    onChange={() => undefined}
  />
);
`,
  propsHash: '9ac83e140dcae6b1',
} satisfies ComponentUsage;

export { usage };
