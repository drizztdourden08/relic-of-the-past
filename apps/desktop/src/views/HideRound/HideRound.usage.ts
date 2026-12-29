/* @layer renderer-app @kind data */
import type { ComponentUsage } from '@drizztdourden08/tessera';

const usage = {
  job: 'A round of hide and seek over the game: the lines and the picture while it runs, and a card while a player waits or the points are counted.',
  useWhen: ['The layer inside the picture of the game, the card over the whole game view.'],
  avoidWhen: [{ case: 'The rules and the players.', use: 'HideAndSeek' }],
  rules: ['The lines are drawn by the notices of the HUD in use.', 'Both draw nothing outside a round.'],
  a11y: ['Any controller button answers the card. The picture is a button that makes it larger.'],
  buildingBlock: true,
  example: `import { HideRoundCard } from '@app/views/HideRound';

const Mounted = () => <HideRoundCard />;
`,
  propsHash: '',
} satisfies ComponentUsage;

export { usage };
