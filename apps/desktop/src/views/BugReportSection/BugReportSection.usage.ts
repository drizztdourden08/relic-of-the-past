/* @layer renderer-app @kind data */
import type { ComponentUsage } from '@drizztdourden08/tessera';

const usage = {
  job: 'The part of the bug report dialog that is the game\'s own: a name to show with the report, and the recordings that go with it.',
  useWhen: ['As the section of the bug report dialog while the player is signed in.'],
  avoidWhen: [{ case: 'A name that is never shown in public.', use: 'TextInput' }],
  rules: [
    'It says that the report and the name are public before it asks for the name.',
    'The name can stay empty. It goes out through setExtras as reporterName.',
    'A name that looks like an e-mail address is refused with a reason.',
  ],
  a11y: ['The reason of a refused name belongs to its field, so it is read out with it.'],
  buildingBlock: true,
  example: `import type { ComponentProps } from 'react';
import { BugReportSection } from '@app/views/BugReportSection';

const Mounted = (props: ComponentProps<typeof BugReportSection>) => <BugReportSection {...props} />;
`,
  propsHash: '407943d6b5fcbe50',
} satisfies ComponentUsage;

export { usage };
