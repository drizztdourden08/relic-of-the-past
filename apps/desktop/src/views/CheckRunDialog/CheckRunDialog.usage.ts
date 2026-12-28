/* @layer renderer-app @kind data */
import type { ComponentUsage } from '@drizztdourden08/tessera';

const usage = {
  job: 'A button that opens the check of a run file: pick a file, read whether it was changed after the run and compare its code with one seen in a video.',
  useWhen: ['Beside the runs of a profile.'],
  avoidWhen: [{ case: 'A dialog about anything else.', use: 'DialogShell' }],
  rules: [
    'The file is read on this computer and sent nowhere.',
    'The texts never call a run verified: the check covers the file, not how the run was played.',
  ],
  a11y: ['The result is status text, so a screen reader hears it when a file is opened.'],
  tree: { path: ['something over the page', 'a dialog with its own layout'], rule: 'The check of a run file.' },
  example: `import { CheckRunDialog } from '@app/views/CheckRunDialog';

const Mounted = () => <CheckRunDialog />;
`,
  propsHash: '69a6789bb8733db8',
} satisfies ComponentUsage;

export { usage };
