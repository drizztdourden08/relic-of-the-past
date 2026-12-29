/* @layer renderer-app @kind data */
import type { ComponentUsage } from '@drizztdourden08/tessera';

const usage = {
  job: 'The Race page of the app menu: name, clock, race code, rules, Forfeit and the result card.',
  useWhen: ['As the Race screen of a profile that is a race.'],
  avoidWhen: [{ case: 'A few facts with labels.', use: 'FactsPanel' }],
  rules: ['Pass players to show a list of the racers above the facts.'],
  a11y: ['The clock is a timer, and Forfeit asks once more in a dialog.'],
  buildingBlock: true,
  example: `import { RaceMenuPage } from '@app/views/RaceMenuPage';

const Mounted = () => <RaceMenuPage />;
`,
  propsHash: 'ea86f9ecf2137971',
} satisfies ComponentUsage;

export { usage };
