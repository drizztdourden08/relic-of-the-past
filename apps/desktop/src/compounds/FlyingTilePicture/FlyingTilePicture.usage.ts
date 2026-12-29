/* @layer renderer-app @kind data */
import type { ComponentUsage } from '@drizztdourden08/tessera';

const usage = {
  job: 'A small picture of a flying tile pattern, drawn from its cells. The first tile to rise is the brightest.',
  useWhen: ['A choice or a summary shows which pattern the flying floor tiles follow.'],
  avoidWhen: [{ case: 'A picture made of pixels.', use: 'PixelThumbnail' }],
  rules: ['Pass the cells in the order the tiles rise. The picture centers them on a floor of eight by eight.'],
  a11y: ['It is hidden from screen readers. The choice that holds it carries the name.'],
  buildingBlock: true,
  example: `import { FlyingTilePicture } from '@app/compounds/FlyingTilePicture';

const Mounted = () => <FlyingTilePicture cells={[{ x: 0, y: 0 }, { x: 1, y: 1 }]} />;
`,
  propsHash: 'e816e9feae3783d8',
} satisfies ComponentUsage;

export { usage };
