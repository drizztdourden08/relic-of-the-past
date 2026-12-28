/* @layer renderer-app @kind data */
import type { ComponentUsage } from '@drizztdourden08/tessera';

const usage = {
  job: 'A box that scales a drawing of a fixed size until it fits, without changing its shape.',
  useWhen: ['A part with its own size, such as a keyboard, sits in a panel the player can resize.'],
  avoidWhen: [{ case: 'Text and controls that can wrap.', use: 'Flex' }],
  rules: ['Give the parent a width and a height; limit is the largest scale.'],
  a11y: ['It adds no role; the drawing inside names itself.'],
  buildingBlock: true,
  example: `import { FitBox } from '@app/compounds/FitBox';

const Mounted = () => <FitBox limit={2}>Drawing</FitBox>;
`,
  propsHash: '27ac1d9aa7e9d6c7',
} satisfies ComponentUsage;

export { usage };
