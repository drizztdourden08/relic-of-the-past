/* @layer renderer-app @kind data */
import type { ComponentUsage } from '@drizztdourden08/tessera';

const usage = {
  job: 'The piece of the hider\'s picture in a hide and seek round, scaled up with hard pixels to one fixed frame.',
  useWhen: ['Beside the game of a seeker, and for the hider as the picture the others get.'],
  avoidWhen: [{ case: 'A picture that is not made of pixels.', use: 'Image' }],
  rules: ['The frame keeps its size while the piece grows.', 'It draws the pixels it gets and asks for nothing.'],
  a11y: ['The label says whose picture it is.'],
  buildingBlock: true,
  example: `import { HiderPicture } from '@app/compounds/HiderPicture';

const Mounted = () => <HiderPicture piece={null} label="What Kim sees" />;
`,
  propsHash: '',
} satisfies ComponentUsage;

export { usage };
