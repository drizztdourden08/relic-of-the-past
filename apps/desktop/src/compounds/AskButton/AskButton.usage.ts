/* @layer renderer-components @kind data */
import type { ComponentUsage } from '@drizztdourden08/tessera';

const usage = {
  job: 'A danger button that asks once more in a dialog before it acts.',
  useWhen: ['For a step that cannot be undone, such as giving up a race.'],
  avoidWhen: [{ case: 'A small tool in a row.', use: 'ConfirmIconButton' }],
  rules: ['The dialog confirms with the label of the button.'],
  a11y: ['The question is a dialog with a title and a message.'],
  buildingBlock: true,
  example: `import { AskButton } from '@app/compounds/AskButton';

const Mounted = () => <AskButton label="Forfeit" title="Forfeit this race?" message="This cannot be undone." onConfirm={() => undefined} />;
`,
  propsHash: '8165275f13775d4a',
} satisfies ComponentUsage;

export { usage };
