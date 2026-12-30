/* @layer renderer-app @kind data */
import type { ComponentUsage } from '@drizztdourden08/tessera';

const usage = {
  job: 'The frame around a creation form. In a low window, such as a phone held sideways, the whole form scrolls as one.',
  useWhen: ['Around each Wizard that fills the detail side of a page.'],
  avoidWhen: [{ case: 'A form in a window of its own.', use: 'WizardDialog' }],
  rules: ['In a window of normal height it changes nothing: title and buttons stay, and the rows scroll between them.'],
  a11y: ['The focus goes to the title of each step, which brings it into view.'],
  buildingBlock: true,
  example: `import { FormFrame } from '@app/compounds/FormFrame';

const Create = () => <FormFrame>The form</FormFrame>;
`,
  propsHash: '',
} satisfies ComponentUsage;

export { usage };
