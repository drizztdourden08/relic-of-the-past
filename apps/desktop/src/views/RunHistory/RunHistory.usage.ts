/* @layer renderer-app @kind data */
import type { ComponentUsage } from '@drizztdourden08/tessera';

const usage = {
  job: 'The runs of one profile, newest first: status, date, both times and the run code, with the button that opens the split editor.',
  useWhen: ['On the Home tab of a profile.'],
  avoidWhen: [{ case: 'Rows the reader sorts or filters.', use: 'DataTable' }],
  rules: ['Pass the profile id; the view reads the run index of that profile itself.', 'It lists the last twenty runs.'],
  a11y: ['The runs are a labelled list and each time has its clock named under it.'],
  tree: { path: ['data', 'a row in a list, with its actions'], rule: 'The runs of a profile.' },
  example: `import { RunHistory } from '@app/views/RunHistory';

const Mounted = () => <RunHistory profileId="profile-1" />;
`,
  propsHash: 'c3fb91f981ba6ba6',
} satisfies ComponentUsage;

export { usage };
