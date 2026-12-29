/* @layer renderer-app @kind data */
import type { ComponentUsage } from '@drizztdourden08/tessera';

const usage = {
  job: 'The names of other players, each over its figure in the game picture.',
  useWhen: ['Once, as the lowest layer of GameOverlay.'],
  avoidWhen: [{ case: 'A list of who is in the session.', use: 'DataTable' }],
  rules: ['Its parent lies exactly over the picture; give it that size.', 'It draws nothing while nobody else is there.'],
  a11y: ['The names take no focus and no clicks.'],
  tree: { path: ['data', 'a drawing', 'in pixels'], rule: 'Labels over the game picture.' },
  example: `import { PlayerNames } from '@app/views/PlayerNames';\n\nconst Names = () => <PlayerNames width={1024} height={896} />;\n`,
  propsHash: 'e80b86fff68dde3d',
} satisfies ComponentUsage;

export { usage };
