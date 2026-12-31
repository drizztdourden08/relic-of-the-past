/* @layer renderer-app @kind data */
import type { ComponentUsage } from '@drizztdourden08/tessera';

const usage = {
  job: 'One mod in the list: who made it, its level, what it adds, why it stopped, and its switch.',
  useWhen: ['The Mods page lists what is in the mods folder.'],
  avoidWhen: [{ case: 'A pack from the Hookshop.', use: 'Card' }],
  rules: ['It draws ready texts only. The view turns a problem into a sentence.'],
  a11y: ['The switch carries the label of the row, and a stop is a callout with text.'],
  tree: { path: ['data', 'a row in a list, with its actions'], rule: 'A mod in the list of mods.' },
  example: `import { ModRow } from '@app/compounds/ModRow';

const Listed = () => (
  <ModRow name="Goal Notes" byline="RotP, version 1.0.0" level="Boxed" levelNote="Its code runs in a closed box." description="Write down goals." adds="Adds 1 page" stop={null} on disabled={false} onChange={() => undefined} switchLabel="On for this profile" />
);
`,
  propsHash: '',
} satisfies ComponentUsage;

export { usage };
