/* @layer renderer-app @kind data */
import type { ComponentUsage } from '@drizztdourden08/tessera';

const usage = {
  job: 'One card of a picker: a picture, its name below, and an outline while it is chosen.',
  useWhen: ['A picker shows its choices as cards with a picture.'],
  avoidWhen: [{ case: 'A whole grid of cards where one is chosen.', use: 'PictureCards' }],
  rules: ['The picker sets the role, the chosen state and the tab stop. The card only draws them.'],
  a11y: ['It is a button. The picker gives it the role of a radio or a checkbox and its label.'],
  buildingBlock: true,
  example: `import { CardButton } from '@app/compounds/CardButton';

const Mounted = () => <CardButton name="Plain" picture={null} role="radio" aria-checked aria-label="Plain" />;
`,
  propsHash: '',
} satisfies ComponentUsage;

export { usage };
