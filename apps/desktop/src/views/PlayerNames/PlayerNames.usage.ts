/* @layer renderer-app @kind data */
import type { ComponentUsage } from '@drizztdourden08/tessera';

const usage = {
  job: 'The names of other players, each over its figure in the game picture.',
  useWhen: ['Once, over the game canvas, while a game runs.'],
  avoidWhen: [{ case: 'A list of who is in the session.', use: 'DataTable' }],
  rules: ['Give it the size the canvas is shown at.', 'It draws nothing while nobody else is there.'],
  a11y: ['The names take no focus and no clicks.'],
  tree: { path: ['data', 'a drawing', 'in pixels'], rule: 'Labels over the game picture.' },
  example: `import { PlayerNames } from '@app/views/PlayerNames';\n\nconst Names = () => <PlayerNames width={1024} height={896} />;\n`,
  propsHash: '',
} satisfies ComponentUsage;

export { usage };
