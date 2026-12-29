/* @layer renderer-app @kind data */
import type { ComponentUsage } from '@drizztdourden08/tessera';

const usage = {
  job: 'The piece of the hider\'s picture in a hide and seek round, scaled up with hard pixels to one fixed frame.',
  useWhen: ['Beside the game of a seeker, and for the hider as the picture the others get.'],
  avoidWhen: [{ case: 'A picture that is not made of pixels.', use: 'Image' }],
  rules: ['The frame keeps its size while the piece grows.', 'The pixels come through the feed and never as a property: the development build of React copies each changed property into its log.'],
  a11y: ['The label says whose picture it is.'],
  buildingBlock: true,
  example: `import { HiderPicture } from '@app/compounds/HiderPicture';

const feed = { now: () => null, subscribe: () => () => undefined };

const Mounted = () => <HiderPicture feed={feed} label="What Kim sees" />;
`,
  propsHash: '',
} satisfies ComponentUsage;

export { usage };
