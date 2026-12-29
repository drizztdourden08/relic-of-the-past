/* @layer renderer-components @kind data */
import type { ComponentUsage } from '@drizztdourden08/tessera';

const usage = {
  job: 'The Light Studio: the overworld area of the running game on one stage with its light, the objects that cast shadows, the ground heights, the lamps and the moods.',
  useWhen: ['As the body of the Light Studio screen, in a window of 1920 by 1080 or larger, with Developer Tools on.'],
  avoidWhen: [{ case: 'Drawing the pixels of a sprite.', use: 'SpriteStudio' }],
  rules: [
    'Pass isGameRunning: without a running game the view says how to get an area.',
    'The view edits the light project of the store, which the game shows at once; saving writes the project file and needs a development build.',
  ],
  a11y: ['The stage takes the keyboard focus on a click, and every tool, picture and panel has a control with a name.'],
  tree: { path: ['a full screen view', 'one big custom surface, such as calibration'], rule: 'The Light Studio.' },
  example: `import { LightStudio } from '@app/views/LightStudio';

const Layer = () => <LightStudio isGameRunning />;
`,
  propsHash: '22da446f0c9bb1f8',
} satisfies ComponentUsage;

export { usage };
