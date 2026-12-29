/* @layer renderer-app @kind data */
import type { ComponentUsage } from '@drizztdourden08/tessera';

const usage = {
  job: 'The presets of the randomizer form: the ready made ones and the ones the player saved, with use, rename, duplicate, share and delete.',
  useWhen: ['As the first tab of the randomizer options.'],
  avoidWhen: [{ case: 'One choice out of a few values.', use: 'Select' }],
  rules: ['Pass the values the form shows now.', 'Leave onApply out for a seed that is already rolled.'],
  a11y: ['Each card has a title and named actions.'],
  buildingBlock: true,
  example: `import type { ComponentProps } from 'react';
import { OptionPresets } from '@app/views/OptionPresets';

const Presets = (props: ComponentProps<typeof OptionPresets>) => <OptionPresets {...props} />;
`,
  propsHash: '294cdb74083a466d',
} satisfies ComponentUsage;

export { usage };
