/* @layer renderer-app @kind data */
import type { ComponentUsage } from '@drizztdourden08/tessera';

const usage = {
  job: 'The Play together page: make a lobby or join one, choose what is shared, and see who is there.',
  useWhen: ['On its own page of the app menu, with Developer Tools on.'],
  avoidWhen: [{ case: 'Everybody plays his own seed.', use: 'LobbySetup' }],
  rules: ['The host chooses what is shared, once.', 'The connection belongs to the running game, not to this page.'],
  a11y: ['Every choice is a labelled control.'],
  buildingBlock: true,
  example: `import { PlayTogether } from '@app/views/PlayTogether';

const Mounted = () => <PlayTogether />;
`,
  propsHash: '',
} satisfies ComponentUsage;

export { usage };
