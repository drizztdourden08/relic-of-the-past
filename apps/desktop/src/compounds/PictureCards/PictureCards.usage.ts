/* @layer renderer-app @kind data */
import type { ComponentUsage } from '@drizztdourden08/tessera';

const usage = {
  job: 'A grid that picks one of several looks. Each card shows a small picture and its name.',
  useWhen: ['The choices differ in how they look, and a picture says it better than a name.'],
  avoidWhen: [{ case: 'A choice with no picture.', use: 'Select' }],
  rules: ['The caller gives the picture ready to draw, all of one size.'],
  a11y: ['The grid is one Tab stop with arrow keys. Each card is a radio, named by its name.'],
  buildingBlock: true,
  example: `import { PictureCards } from '@app/compounds/PictureCards';

const Mounted = () => (
  <PictureCards label="Look" chosen="plain" cards={[{ value: 'plain', label: 'Plain', picture: null }]} onPick={() => undefined} />
);
`,
  propsHash: '',
} satisfies ComponentUsage;

export { usage };
