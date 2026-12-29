/* @layer renderer-app @kind data */
import type { ComponentUsage } from '@drizztdourden08/tessera';

const usage = {
  job: 'The card over the waiting game at the start of a race: name, race code and Ready, then the countdown.',
  useWhen: ['Over the game picture, for a profile that is a race.'],
  avoidWhen: [{ case: 'A question with an answer.', use: 'Dialog' }],
  rules: ['It draws nothing for a profile that is no race, and nothing once the clock runs.'],
  a11y: ['Ready takes the focus, and the countdown is a timer.'],
  buildingBlock: true,
  example: `import { RaceStart } from '@app/views/RaceStart';

const Mounted = () => <RaceStart />;
`,
  propsHash: '69a6789bb8733db8',
} satisfies ComponentUsage;

export { usage };
