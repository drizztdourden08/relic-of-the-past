/* @layer renderer-app @kind data */
import type { ComponentUsage } from '@drizztdourden08/tessera';

const usage = {
  job: 'A button that opens the split editor: the named split lists of the app, their rows and the events a row can watch.',
  useWhen: ['In the settings of the timer widget and beside the runs of a profile.'],
  avoidWhen: [{ case: 'A list of names the user adds to and deletes from.', use: 'ItemList' }],
  rules: [
    'The lists belong to the app, so every profile uses the same ones.',
    'A run keeps the list it started with; an edit applies to the next run.',
    'The last row is always the Triforce room and cannot be moved, renamed or switched off.',
  ],
  a11y: ['Each move and remove control is a labelled button, so the list can be ordered from the keyboard.'],
  tree: { path: ['something over the page', 'a dialog with its own layout'], rule: 'The editor of the split lists.' },
  example: `import { SplitEditor } from '@app/views/SplitEditor';

const Mounted = () => <SplitEditor />;
`,
  propsHash: '69a6789bb8733db8',
} satisfies ComponentUsage;

export { usage };
