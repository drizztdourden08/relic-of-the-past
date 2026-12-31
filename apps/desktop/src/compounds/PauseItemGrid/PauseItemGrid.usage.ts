/* @layer renderer-app @kind data */
import type { ComponentUsage } from '@drizztdourden08/tessera';

const usage = {
  job: 'The item grid of the original pause menu, with the cursor on the selected item.',
  useWhen: ['Inside PauseMenuView.'],
  avoidWhen: [{ case: 'The items screen of the enhanced menu.', use: 'Card' }],
  rules: [
    'Pass one cell per item, in the order of the menu.',
    'Pass split when each bottle and the shovel have a cell of their own.',
    'Pass staticSelection to stop the cursor from flashing.',
    'Pass headings in the interface language; without them the game art words are drawn.',
  ],
  a11y: ['It draws game art over the game picture.'],
  buildingBlock: true,
  example: `import type { ComponentProps } from 'react';
import { PauseItemGrid } from '@app/compounds/PauseItemGrid';

const Mounted = (props: ComponentProps<typeof PauseItemGrid>) => <PauseItemGrid {...props} />;
`,
  propsHash: '920f1d9821d7308d',
} satisfies ComponentUsage;

export { usage };
