/* @layer renderer-app @kind data */
import type { ComponentUsage } from '@drizztdourden08/tessera';

const usage = {
  job: 'A picture of a flying tile design, drawn from its rows of text.',
  useWhen: ['A choice or a summary shows which design the flying floor tiles follow.'],
  avoidWhen: [{ case: 'A picture made of pixels in several colours.', use: 'PixelThumbnail' }],
  rules: ['Pass the rows of the design. A # is a pressed tile, a dot is floor.'],
  a11y: ['It is hidden from screen readers. The choice that holds it carries the name.'],
  buildingBlock: true,
  example: `import { FlyingTilePicture } from '@app/compounds/FlyingTilePicture';

const Mounted = () => <FlyingTilePicture rows={['.##.', '####']} />;
`,
  propsHash: '',
} satisfies ComponentUsage;

export { usage };
