/* @layer renderer-app @kind data */
import type { ComponentUsage } from '@drizztdourden08/tessera';

const usage = {
  job: 'One randomizer option with places: how each place is set, ranges, ticks, shares, and lines that say what the seed will do.',
  useWhen: ['For every randomizer option that is more than one switch or one choice.'],
  avoidWhen: [{ case: 'One switch, choice or number.', use: 'OptionRow' }],
  rules: ['Describe the option as a block in the randomizer package, never build a form of its own.', 'Leave onChange out for the read only form.', 'Pass refusal for a reason that needs the other options too.'],
  a11y: ['Each control is named by its field.'],
  buildingBlock: true,
  example: `import type { ComponentProps } from 'react';
import { SettingBlock } from '@app/compounds/SettingBlock';

const Mounted = (props: ComponentProps<typeof SettingBlock>) => <SettingBlock {...props} />;
`,
  propsHash: 'ae0db16fabd5bfbb',
} satisfies ComponentUsage;

export { usage };
