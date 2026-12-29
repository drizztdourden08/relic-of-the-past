/* @layer site-kit @kind data */
import type { ComponentUsage } from '@drizztdourden08/tessera';

const usage = {
  job: 'The check of a run file: it opens a file, says whether its chain is whole, shows the run code and compares it with a code typed by the reader.',
  useWhen: ['In the app and on a site, where somebody wants to compare a run file with the code seen in a video.'],
  avoidWhen: [{ case: 'Picking a file with no check of its content.', use: 'DropZone' }],
  rules: [
    'Pass every text in words and a pick callback that returns the name and the text of the chosen file.',
    'It reads nothing itself and sends nothing anywhere: the check runs on the text it is handed.',
    'Pass renderBuilds to show which build played the run; leave it out where the official builds cannot be looked up.',
    'No text may call a run verified. The check shows that a file was not changed, never that nobody cheated.',
  ],
  a11y: ['The result and the compare answer are status text, so a screen reader hears them when they change.'],
  buildingBlock: true,
  example: `import { CheckRun } from '@rotp/design';\nimport type { CheckRunWords, PickedRunFile } from '@rotp/design';\n\nconst CheckRunSample = ({ words, onPick }: { words: CheckRunWords; onPick: () => Promise<PickedRunFile | null> }) => (\n  <CheckRun words={words} onPick={onPick} />\n);\n`,
  propsHash: '04a22504c334d5ae',
} satisfies ComponentUsage;

export { usage };
