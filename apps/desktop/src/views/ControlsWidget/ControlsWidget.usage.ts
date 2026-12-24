/* @layer renderer-app @kind data */
import type { ComponentUsage } from '@drizztdourden08/tessera';

const usage = {
  job: 'The live controls widget: the mapped controls of the player, each lit while it is pressed.',
  useWhen: ['As the content of the live controls widget in the dock.'],
  avoidWhen: [{ case: 'One control named in a line of text.', use: 'InputGlyph' }],
  rules: ['Mount it as widget content; it reads the input manager and never writes to it.'],
  a11y: ['Each glyph has the name of its control as alternative text, next to the action.'],
  tree: { path: ['layout', 'panels the user docks and moves'], rule: 'The mapped controls as a dockable widget.' },
  example: `import { ControlsWidgetContent } from '@app/views/ControlsWidget';

const Mounted = () => <ControlsWidgetContent />;
`,
  propsHash: '69a6789bb8733db8',
} satisfies ComponentUsage;

export { usage };
