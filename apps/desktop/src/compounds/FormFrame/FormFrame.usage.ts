/* @layer renderer-app @kind data */
import type { ComponentUsage } from '@drizztdourden08/tessera';

const usage = {
  job: 'The frame around a creation form. In a low window, such as a phone held sideways, the whole form scrolls as one.',
  useWhen: ['Around each Wizard that fills the detail side of a page.'],
  avoidWhen: [{ case: 'A form in a window of its own.', use: 'WizardDialog' }],
  rules: ['Give it the id of the step, so each step starts at its title.', 'In a window of normal height it changes nothing: title and buttons stay, and the rows scroll between them.'],
  a11y: ['The Wizard moves the focus to the title of each step.'],
  buildingBlock: true,
  example: `import { FormFrame } from '@app/compounds/FormFrame';

const Create = () => <FormFrame stepId="first">The form</FormFrame>;
`,
  propsHash: '',
} satisfies ComponentUsage;

export { usage };
