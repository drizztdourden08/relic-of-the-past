/* @layer renderer-app @kind data */
import type { ComponentUsage } from '@drizztdourden08/tessera';

const usage = {
  job: 'One mod in the list on one line: its switch, name, version and level, and what it asks of the player. A click opens the rest with its buttons.',
  useWhen: ['The Mods Manager lists what is in the mods folder.'],
  avoidWhen: [{ case: 'A pack from the Hookshop.', use: 'Card' }],
  rules: ['It draws ready texts only. The view turns a problem into a sentence.', 'Set asks on a note the player must decide on. It then stays in sight, and the row carries a mark.', 'Pass handle for the grip of a list that can be put in order.'],
  a11y: ['The switch is named by switchLabel, which holds the name of the mod, and every note is a callout with text.'],
  tree: { path: ['data', 'a row in a list, with its actions'], rule: 'A mod in the list of mods.' },
  example: `import { ModRow } from '@app/compounds/ModRow';

const Listed = () => (
  <ModRow name="Goal Notes" byline="RotP, version 1.0.0" level="Boxed" levelNote="Its code runs in a closed box." description="Write down goals." adds="Adds 1 page" notes={[]} on disabled={false} onChange={() => undefined} switchLabel="Goal Notes, on for this profile" asksLabel="Needs your attention" buttons={[]} />
);
`,
  propsHash: '',
} satisfies ComponentUsage;

export { usage };
