/* @layer renderer-app @kind data */
import type { ComponentUsage } from '@drizztdourden08/tessera';

const usage = {
  job: 'A list that picks one HUD layout, in the groups built in, imported and your own.',
  useWhen: ['When the player chooses the HUD that the game draws.'],
  avoidWhen: [{ case: 'A short list of options that are not HUD layouts.', use: 'Select' }],
  rules: [
    'Pass every layout the player has. A group with no layout is left out.',
    'A layout with a large version gets a switch beside the list, and the large version is no entry of its own.',
    'A HUD made from another one names that HUD and its author under its own name.',
  ],
  a11y: ['The label names the list for a screen reader.'],
  buildingBlock: true,
  example: `import type { ComponentProps } from 'react';
import { HudLayoutPicker } from '@app/compounds/HudLayoutPicker';

const Mounted = (props: ComponentProps<typeof HudLayoutPicker>) => <HudLayoutPicker {...props} />;
`,
  propsHash: 'af63f81c76eb7ff7',
} satisfies ComponentUsage;

export { usage };
