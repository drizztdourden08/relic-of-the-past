/* @layer renderer-app @kind data */
import type { ComponentUsage } from '@drizztdourden08/tessera';

const usage = {
  job: 'A button that also shows the controller buttons or keys that do the same.',
  useWhen: ['Over the running game, where a player holds a controller.'],
  avoidWhen: [{ case: 'A page that only a mouse, a finger or the keyboard reaches.', use: 'Button' }],
  rules: ['Pass the bindings of the device in use; without them it is a plain button.', 'The pictures are drawn as they are, never tinted.', 'Listen for the press with useVerbPress.'],
  a11y: ['The name is the label with the names of the buttons after it.'],
  buildingBlock: true,
  example: `import { PadButton } from '@app/compounds/PadButton';

const Mounted = () => <PadButton label="Ready" controls={[]} variant="primary" />;
`,
  propsHash: '',
} satisfies ComponentUsage;

export { usage };
