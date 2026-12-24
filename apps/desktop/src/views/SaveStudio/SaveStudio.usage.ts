/* @layer renderer-app @kind data */
import type { ComponentUsage } from '@drizztdourden08/tessera';

const usage = {
  job: 'Manages the in-game save files of every profile: create, rename, duplicate, erase, import, export and backups.',
  useWhen: ['As the body of the saves page of the studios.'],
  avoidWhen: [{ case: 'A list of records with nothing to edit.', use: 'DataTable' }],
  rules: ['Pass the profiles and whether a game runs. The files of the running profile open read only.'],
  a11y: ['Each file is a row of a labelled list, and every result is announced in a status line.'],
  tree: { path: ['layout', 'a list beside its detail'], rule: 'The save file studio.' },
  example: `import { SaveStudio } from '@app/views/SaveStudio';\n\nconst Page = () => <SaveStudio profiles={[]} isGameRunning={false} runningProfileId={null} />;\n`,
  propsHash: '1ed92c40f3f0c9bf',
} satisfies ComponentUsage;

export { usage };
