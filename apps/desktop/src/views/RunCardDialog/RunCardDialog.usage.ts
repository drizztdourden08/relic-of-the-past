/* @layer renderer-app @kind data */
import type { ComponentUsage } from '@drizztdourden08/tessera';

const usage = {
  job: 'The info card of a run or of a randomizer seed in a dialog, with buttons that copy it as a picture or as text, save the run file and show the splits.',
  useWhen: ['From a finished run in the timer widget, from a run in the list of a profile, and from the seed of a randomizer profile before a run.'],
  avoidWhen: [{ case: 'Checking a run file somebody sent.', use: 'CheckRunDialog' }],
  rules: [
    'Pass a run to show its card; a run with a seed also offers the seed card.',
    'Pass only seed facts to show the seed card before a run.',
    'The card never shows a player, slot or profile name.',
    'Mount it with the id of the run as its key, so the buttons start fresh for each run.',
  ],
  a11y: ['The result of a copy is status text, so a screen reader hears it.'],
  tree: { path: ['something over the page', 'a dialog with its own layout'], rule: 'The card of a run or a seed.' },
  example: `import { useState } from 'react';
import type { RunRecord } from '@rotp/run-record';
import { RunCardDialog } from '@app/views/RunCardDialog';

const Mounted = ({ run }: { run: RunRecord }) => {
  const [open, setOpen] = useState(true);
  return <RunCardDialog key={run.id} open={open} onClose={() => setOpen(false)} run={run} seed={null} />;
};
`,
  propsHash: '70b6dbc93464da3a',
} satisfies ComponentUsage;

export { usage };
