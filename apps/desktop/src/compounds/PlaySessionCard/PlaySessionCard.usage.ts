/* @layer renderer-app @kind data */
import type { ComponentUsage } from '@drizztdourden08/tessera';

const usage = {
  job: 'One play session in the list of sessions, with its time, length and the checks it found.',
  useWhen: ['Listing the play sessions of a profile.'],
  avoidWhen: [{ case: 'One fact with a label.', use: 'StatRow' }],
  rules: [
    'Pass the session record as the store returns it.',
    'Pass dates, the date format options of the app, and endLabel, which turns the end time into the line under the date.',
  ],
  a11y: ['The facts are text.'],
  tree: { path: ['data', 'one record, compact and read only'], rule: 'A play session of a profile.' },
  example: `import type { ComponentProps } from 'react';
import { PlaySessionCard } from '@app/compounds/PlaySessionCard';

const Mounted = (props: ComponentProps<typeof PlaySessionCard>) => <PlaySessionCard {...props} />;
`,
  propsHash: 'd9f092f5a63f4981',
} satisfies ComponentUsage;

export { usage };
