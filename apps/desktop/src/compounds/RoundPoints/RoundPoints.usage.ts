/* @layer renderer-app @kind data */
import type { ComponentUsage } from '@drizztdourden08/tessera';

const usage = {
  job: 'The points table of hide and seek: the place, the last round and all points of each player.',
  useWhen: ['After a round, over the held game and on the Hide and seek page.'],
  avoidWhen: [{ case: 'A table to sort and filter.', use: 'DataTable' }],
  rules: ['Whoever is ready for the next round has a check mark.', 'It counts nothing itself; the rules package does.'],
  a11y: ['Each column has a header.'],
  buildingBlock: true,
  example: `import { READY_SETS, openHideGame } from '@rotp/play-modes';
import { RoundPoints } from '@app/compounds/RoundPoints';

const game = openHideGame({ rules: READY_SETS.normal, players: ['Kim', 'Leo'], seed: 'a' });

const Mounted = () => <RoundPoints game={game} me="Kim" ready={[]} />;
`,
  propsHash: '',
} satisfies ComponentUsage;

export { usage };
