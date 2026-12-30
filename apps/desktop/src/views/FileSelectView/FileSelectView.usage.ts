/* @layer renderer-app @kind data */
import type { ComponentUsage } from '@drizztdourden08/tessera';

const usage = {
  job: 'The file select a HUD layout describes, drawn over the game\'s own: files, copy, erase, name entry and where to start.',
  useWhen: ['While the core shows its file select and the player chose a drawn look.'],
  avoidWhen: [{ case: 'A question the player answers in the app, outside the game.', use: 'Dialog' }],
  rules: ['Mount it inside GameOverlay only. The core keeps the cursor and the files; this view only shows them and points.'],
  a11y: ['Every line moves with the d-pad or the arrow keys, and the mouse and a finger point at the same lines.'],
  tree: { path: ['something over the page', 'a dialog with its own layout'], rule: 'The file select when a drawn look is chosen.' },
  example: `import { FileSelectView } from '@app/views/FileSelectView';

const Overlay = () => <FileSelectView />;
`,
  propsHash: 'e3b0c44298fc1c14',
} satisfies ComponentUsage;

export { usage };
