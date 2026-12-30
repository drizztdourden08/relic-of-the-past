/* @layer renderer-app @kind data */
import type { ComponentUsage } from '@drizztdourden08/tessera';

const usage = {
  job: 'The frame of a card that lies over the held game: a dimmed picture behind it, and no touch buttons above it.',
  useWhen: ['Each card over the game that the player has to read or answer.'],
  avoidWhen: [{ case: 'A question with an answer, over any page.', use: 'Dialog' }],
  rules: ['The touch buttons are gone while it is up, so a finger reaches the card.', 'A card that is higher than the window scrolls.'],
  a11y: ['The card inside carries the heading and the focus.'],
  buildingBlock: true,
  example: `import { Card } from '@drizztdourden08/tessera/primitives';
import { GameCover } from '@app/views/GameCover';

const Wait = () => <GameCover hasScene><Card title="Wait" /></GameCover>;
`,
  propsHash: '',
} satisfies ComponentUsage;

export { usage };
