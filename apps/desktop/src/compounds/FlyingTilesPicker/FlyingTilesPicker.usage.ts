/* @layer renderer-app @kind data */
import type { ComponentUsage } from '@drizztdourden08/tessera';

const usage = {
  job: 'A grid that picks one or several designs for the flying floor tiles. Each card shows the drawing, its name and three dots for how hard it is.',
  useWhen: ['The player chooses the design, or the set of designs, of the flying floor tiles.'],
  avoidWhen: [{ case: 'A choice with no picture.', use: 'Select' }],
  rules: ['Set several for a set of designs. onPick then toggles, and the caller keeps the list.', 'Only designs belong in the grid. A mode goes in its own control.'],
  a11y: ['The grid is one Tab stop with arrow keys. Each card is a radio, or a checkbox with several, named by its name and level.'],
  buildingBlock: true,
  example: `import { FlyingTilesPicker } from '@app/compounds/FlyingTilesPicker';

const Mounted = () => (
  <FlyingTilesPicker
    label="Design"
    chosen={['bar']}
    cards={[{ value: 'bar', label: 'Bar', level: 'Easy', marks: 1, rows: ['....', '####'] }]}
    onPick={() => undefined}
  />
);
`,
  propsHash: '',
} satisfies ComponentUsage;

export { usage };
