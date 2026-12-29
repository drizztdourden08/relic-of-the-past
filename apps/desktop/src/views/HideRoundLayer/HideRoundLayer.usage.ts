/* @layer renderer-app @kind data */
import type { ComponentUsage } from '@drizztdourden08/tessera';

const usage = {
  job: 'A running round of hide and seek inside the picture of the game: the clock, the clues and the picture that grows.',
  useWhen: ['Once, among the layers over the game.'],
  avoidWhen: [{ case: 'A question with an answer.', use: 'Dialog' }],
  rules: ['The lines are drawn by the notices of the HUD in use.', 'It draws nothing outside a round.'],
  a11y: ['The picture is a button that makes it larger.'],
  buildingBlock: true,
  example: `import { HideRoundLayer } from '@app/views/HideRoundLayer';

const Mounted = () => <HideRoundLayer height={672} />;
`,
  propsHash: '',
} satisfies ComponentUsage;

export { usage };
