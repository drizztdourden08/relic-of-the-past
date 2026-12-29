/* @layer renderer-app @kind data */
import type { ComponentUsage } from '@drizztdourden08/tessera';

const usage = {
  job: 'The way to a check, drawn as a ribbon over the game picture, with one line of news about it.',
  useWhen: ['Once, inside the game layer, over the game picture and under the HUD.'],
  avoidWhen: [{ case: 'A line of text for the player.', use: 'Status' }],
  rules: ['Pass the size of the game picture in pixels.', 'The way itself comes from the path guide store; this view asks for it and draws it.'],
  a11y: ['The news line is a status, and the ribbon stands still when less motion is asked for.'],
  tree: { path: ['something over the page', 'a dialog with its own layout'], rule: 'The way to a check over the game picture.' },
  example: `import { PathRibbon } from '@app/views/PathRibbon';\n\nconst Shown = () => <PathRibbon width={512} height={448} />;\n`,
  propsHash: 'e80b86fff68dde3d',
} satisfies ComponentUsage;

export { usage };
