/* @layer renderer-app @kind data */
import type { ComponentUsage } from '@drizztdourden08/tessera';

const usage = {
  job: 'The Archipelago room of a race without Archipelia: its address, the players and their checks, and the countdown of the server.',
  useWhen: ['On the Race page and over the waiting game, for a race profile that plays in an Archipelago room.'],
  avoidWhen: [{ case: 'A race that runs through an Archipelia lobby.', use: 'Card' }],
  rules: ['It draws nothing for a profile without such a room.', 'The server counts down, every game follows it.'],
  a11y: ['What the room leaves open is said in words, never by colour alone.'],
  buildingBlock: true,
  example: `import { RaceRoom } from '@app/views/RaceRoom';

const Mounted = () => <RaceRoom />;
`,
  propsHash: '69a6789bb8733db8',
} satisfies ComponentUsage;

export { usage };
