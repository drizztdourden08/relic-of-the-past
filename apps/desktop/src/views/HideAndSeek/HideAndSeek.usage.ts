/* @layer renderer-app @kind data */
import type { ComponentUsage } from '@drizztdourden08/tessera';

const usage = {
  job: 'The Hide and seek page: the rules of the host, the players, the start, and the points between the rounds.',
  useWhen: ['On its own page of the app menu, with Developer Tools on.'],
  avoidWhen: [{ case: 'A question with an answer.', use: 'Dialog' }],
  rules: ['Only the host changes the rules, and only before he opens the game.', 'The connection belongs to the running game, not to this page.'],
  a11y: ['Every rule is a labelled control.'],
  buildingBlock: true,
  example: `import { HideAndSeek } from '@app/views/HideAndSeek';

const Mounted = () => <HideAndSeek />;
`,
  propsHash: '',
} satisfies ComponentUsage;

export { usage };
