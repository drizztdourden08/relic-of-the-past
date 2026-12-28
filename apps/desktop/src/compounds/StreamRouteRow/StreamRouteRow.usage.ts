/* @layer renderer-app @kind data */
import type { ComponentUsage } from '@drizztdourden08/tessera';

const usage = {
  job: 'One page of Stream views in a list: its name, its path, its state and its switch.',
  useWhen: ['In the page list of the Stream views window.'],
  avoidWhen: [{ case: 'A row with no state and no switch.', use: 'ListItemRow' }],
  rules: ['Pass the state word already translated as stateLabel.', 'Set locked when the switch cannot be used, such as the sound page while the sound stays on this computer.'],
  a11y: ['Pass switchLabel with the name of the page, so the switch reads alone.', 'The row is a button that reports its selected state.'],
  buildingBlock: true,
  example: `import { StreamRouteRow } from '@app/compounds/StreamRouteRow';

const Mounted = () => (
  <StreamRouteRow name="Timer" path="/timer" state="ready" stateLabel="ready" switchLabel="Offer Timer" on onSelect={() => undefined} onToggle={() => undefined} />
);
`,
  propsHash: '0000000000000000',
} satisfies ComponentUsage;

export { usage };
