/* @layer renderer-app @kind data */
import type { ComponentUsage } from '@drizztdourden08/tessera';

const usage = {
  job: 'The lobby of a race with others: its code, the players, Ready, the tools of the host, and the places once the race runs.',
  useWhen: ['On the Race page and over the waiting game, for a profile that races with others.'],
  avoidWhen: [{ case: 'A question with an answer.', use: 'Dialog' }],
  rules: ['It draws nothing for a profile without a lobby.', 'The connection belongs to the open profile, not to this part.'],
  a11y: ['Ending the race for all asks once more in a dialog.'],
  buildingBlock: true,
  example: `import { RaceLobby } from '@app/views/RaceLobby';

const Mounted = () => <RaceLobby />;
`,
  propsHash: '69a6789bb8733db8',
} satisfies ComponentUsage;

export { usage };
