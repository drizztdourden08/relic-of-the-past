/* @layer renderer-app @kind data */
import type { ComponentUsage } from '@drizztdourden08/tessera';

const usage = {
  job: 'The About screen of the app: the version, the system, whether the build is official, and its build code.',
  useWhen: ['Once, as the screen with the id about in the app shell module, where it takes the place of the one Brock ships.'],
  avoidWhen: [{ case: 'Facts in groups that are only read.', use: 'FactsPanel' }],
  rules: [
    'The build rows come from useBuildInfo; the page of a race or a lobby reads the same hook.',
    'Keep the note that a changed program can also change this display beside the code.',
  ],
  a11y: ['The copy button of the code says that it copies the full hash.'],
  tree: {
    path: ['a full screen view', 'an informational window with no tools, such as About or credits'],
    rule: 'The About screen with the build code.',
  },
  example: `import { AboutScreen } from '@app/views/AboutScreen';\n\nconst Shown = ({ close }: { close: () => void }) => <AboutScreen onClose={close} />;\n`,
  propsHash: '950e3b09f63acefa',
} satisfies ComponentUsage;

export { usage };
