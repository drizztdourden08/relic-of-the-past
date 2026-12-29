/* @layer renderer-components @kind data */
import type { ComponentUsage } from '@drizztdourden08/tessera';

const usage = {
  job: 'The racers of an online race in order: place, name, state, and the time or the checks done.',
  useWhen: ['During and after a race with others.'],
  avoidWhen: [{ case: 'Rows the reader sorts or filters.', use: 'DataTable' }],
  rules: ['Pass the rows of racePlacesOf; the part sorts nothing itself.', 'Pass actionOf to give the host a tool on each row.'],
  a11y: ['The rows are a list with the label you pass.'],
  tree: { path: ['data', 'a row in a list, with its actions'], rule: 'The places of a race.' },
  example: `import { RaceStandings } from '@app/compounds/RaceStandings';

const Mounted = () => <RaceStandings label="Places" places={[]} />;
`,
  propsHash: '006f443861a25573',
} satisfies ComponentUsage;

export { usage };
