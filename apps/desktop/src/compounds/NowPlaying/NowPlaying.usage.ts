/* @layer renderer-app @kind data */
import type { ComponentUsage } from '@drizztdourden08/tessera';

const usage = {
  job: 'The song that plays now: its title, the sound pack it comes from and a small moving mark.',
  useWhen: ['On the music page of Stream views.'],
  avoidWhen: [{ case: 'A list of songs to choose from.', use: 'ListItemRow' }],
  rules: ['Pass pack only when the song comes from a sound pack.', 'Leave it out while no song plays.'],
  a11y: ['The moving mark is hidden from screen readers and stands still when reduced motion is asked for.'],
  buildingBlock: true,
  example: `import { NowPlaying } from '@app/compounds/NowPlaying';

const Mounted = () => <NowPlaying title="Hyrule Castle" />;
`,
  propsHash: 'ad339db79fd05d1b',
} satisfies ComponentUsage;

export { usage };
