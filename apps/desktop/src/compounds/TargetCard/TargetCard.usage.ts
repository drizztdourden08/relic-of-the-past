/* @layer renderer-app @kind data */
import type { ComponentUsage } from '@drizztdourden08/tessera';

const usage = {
  job: 'One thing of the game that a sprite pack can replace: its game art, the new art beside it, its name and whether the pack replaces it.',
  useWhen: ['In the grid of the sprite studio, one card per sprite, item, icon or building.'],
  avoidWhen: [{ case: 'A row in a list of files or packs.', use: 'ListItemRow' }],
  rules: [
    'Pass gameArt as a drawn picture; the card draws nothing of its own.',
    'Pass newArt only when the pack replaces this thing; the game art then turns grey.',
    'Pass status as words, such as in this pack or game art.',
  ],
  a11y: ['The card is one button, pressed when it is the selected one.'],
  buildingBlock: true,
  example: `import type { ComponentProps } from 'react';
import { TargetCard } from '@app/compounds/TargetCard';

const Mounted = (props: ComponentProps<typeof TargetCard>) => <TargetCard {...props} />;
`,
  propsHash: '75479ff854995da6',
} satisfies ComponentUsage;

export { usage };
