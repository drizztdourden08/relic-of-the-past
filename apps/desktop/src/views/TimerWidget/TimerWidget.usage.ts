/* @layer renderer-app @kind data */
import type { ComponentUsage } from '@drizztdourden08/tessera';

const usage = {
  job: 'The timer widget: a running clock with start, stop and reset.',
  useWhen: ['As the content of the timer widget in the dock.'],
  avoidWhen: [{ case: 'The length of a recording.', use: 'DebugCaptureButton' }],
  rules: ['Mount it as widget content; the time lives in the timer store, so it runs on while the widget is closed.'],
  a11y: ['The digits have the timer role; the buttons carry their text.'],
  tree: { path: ['layout', 'panels the user docks and moves'], rule: 'A stopwatch as a dockable widget.' },
  example: `import { TimerWidgetContent } from '@app/views/TimerWidget';

const Mounted = () => <TimerWidgetContent />;
`,
  propsHash: '69a6789bb8733db8',
} satisfies ComponentUsage;

export { usage };
