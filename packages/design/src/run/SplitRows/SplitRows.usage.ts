/* @layer site-kit @kind data */
import type { ComponentUsage } from '@drizztdourden08/tessera';

const usage = {
  job: 'The split rows of a run: each row has a name, the gap to the best run and the time it was reached.',
  useWhen: ['In the timer widget, on a run card and on the page that checks a run file.'],
  avoidWhen: [{ case: 'A table the reader sorts or filters.', use: 'DataTable' }],
  rules: ['Pass texts that are already formatted; the part formats no time.', 'A row that is not reached yet has no gap and no time.'],
  a11y: ['The rows are an ordered list with a label, and the pace is in the sign of the gap text, never in the colour alone.'],
  buildingBlock: true,
  example: `import { SplitRows } from '@rotp/design';\n\nconst rows = [{ id: 'escape', name: 'Escape', gap: '-0:03.1', time: '4:10.2', pace: 'ahead' as const, reached: true }];\n\nconst SplitRowsSample = () => <SplitRows rows={rows} label="Splits" />;\n`,
  propsHash: '699ff5c4c02558aa',
} satisfies ComponentUsage;

export { usage };
