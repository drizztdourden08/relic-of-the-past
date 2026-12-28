/* @layer renderer-app @kind data */
import type { ComponentUsage } from '@drizztdourden08/tessera';

const usage = {
  job: 'The run timer widget: real time and game time of the run of the file in play, its counters and its code.',
  useWhen: ['As the content of the timer widget in the dock.'],
  avoidWhen: [{ case: 'One number that does not run.', use: 'StatTile' }],
  rules: [
    'Mount it as widget content; the run lives in the run store and on disk, so it goes on while the widget is closed.',
    'It has no start, stop or reset: a run starts when a file is opened, and "Give up this run" sits in the widget settings.',
  ],
  a11y: ['The large clock has the timer role; the other lines are plain text.'],
  tree: { path: ['layout', 'panels the user docks and moves'], rule: 'The run timer as a dockable widget.' },
  example: `import { TimerWidgetContent } from '@app/views/TimerWidget';

const Mounted = () => <TimerWidgetContent />;
`,
  propsHash: '69a6789bb8733db8',
} satisfies ComponentUsage;

export { usage };
