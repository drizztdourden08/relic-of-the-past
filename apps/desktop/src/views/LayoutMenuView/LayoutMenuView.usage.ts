/* @layer renderer-app @kind data */
import type { ComponentUsage } from '@drizztdourden08/tessera';

const usage = {
  job: 'The pause menu a HUD layout describes, run in the game: its pages, lists, buttons and actions.',
  useWhen: ['While the game is paused, the enhanced HUD is on and the layout in use has a menu.'],
  avoidWhen: [{ case: 'A menu or a dialog of the app, outside the game.', use: 'Dialog' }],
  rules: ['Mount it inside GameOverlay only; it takes over the menu buttons for as long as it is mounted.'],
  a11y: ['Every line moves with the d-pad or the arrow keys, and the mouse points and clicks the same lines.'],
  tree: { path: ['something over the page', 'a dialog with its own layout'], rule: 'The pause menu when the layout has one.' },
  example: `import type { ComponentProps } from 'react';
import { LayoutMenuView } from '@app/views/LayoutMenuView';

const Pause = ({ menu }: ComponentProps<typeof LayoutMenuView>) => <LayoutMenuView menu={menu} />;
`,
  propsHash: '6127444a273b79a1',
} satisfies ComponentUsage;

export { usage };
