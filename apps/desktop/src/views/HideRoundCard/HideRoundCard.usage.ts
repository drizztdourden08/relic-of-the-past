/* @layer renderer-app @kind data */
import type { ComponentUsage } from '@drizztdourden08/tessera';

const usage = {
  job: 'The card over the held game of a hide and seek round: the wait while somebody hides, and the points when the round is over.',
  useWhen: ['Once, over the whole game view.'],
  avoidWhen: [{ case: 'A question with an answer.', use: 'Dialog' }],
  rules: ['The game stands still behind it.', 'It draws nothing while the player plays.'],
  a11y: ['Each button shows the controller button that does the same, and the main one has the focus.'],
  buildingBlock: true,
  example: `import { HideRoundCard } from '@app/views/HideRoundCard';

const Mounted = () => <HideRoundCard />;
`,
  propsHash: '',
} satisfies ComponentUsage;

export { usage };
