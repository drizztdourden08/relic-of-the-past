/* @layer renderer-app @kind data */
import type { ComponentUsage } from '@drizztdourden08/tessera';

const usage = {
  job: 'The window of Stream views: the switch, every page with its state, address, preview and options, the network key and the sound output.',
  useWhen: ['As the content of the Stream views screen.'],
  avoidWhen: [{ case: 'Only the switch is needed.', use: 'Toggle' }],
  rules: ['Mount it alone; it reads the settings and the status from the stream views store.', 'It hides the key always and the network addresses in streamer mode; Copy still gives the full address.'],
  a11y: ['Each switch names its page, and each copy button names what it copies.'],
  buildingBlock: true,
  example: `import { StreamViews } from '@app/views/StreamViews';

const Mounted = () => <StreamViews />;
`,
  propsHash: '69a6789bb8733db8',
} satisfies ComponentUsage;

export { usage };
