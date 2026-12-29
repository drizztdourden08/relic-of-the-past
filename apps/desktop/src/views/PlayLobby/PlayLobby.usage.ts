/* @layer renderer-app @kind data */
import type { ComponentUsage } from '@drizztdourden08/tessera';

const usage = {
  job: 'The form that makes a lobby on an Archipelia server or joins one with a code.',
  useWhen: ['On the page of a way to play with others that runs through a lobby.'],
  avoidWhen: [{ case: 'A randomizer game with others.', use: 'LobbySetup' }],
  rules: ['The rules of the host go in as children; whoever joins never sees them here.', 'Without a running game it offers to start it.'],
  a11y: ['Every field has a label, and a failure is read out.'],
  buildingBlock: true,
  example: `import { PlayLobby } from '@app/views/PlayLobby';

const Mounted = () => <PlayLobby screen="hide-and-seek" note="Play with the others." onOpen={() => undefined} onJoin={() => undefined} />;
`,
  propsHash: '',
} satisfies ComponentUsage;

export { usage };
