/* @layer renderer-app @kind data */
import type { ComponentUsage } from '@drizztdourden08/tessera';

const usage = {
  job: 'The editor of one names pack: its languages, its names, its header and its export.',
  useWhen: ['In the language manager of the data manager, when a names pack is selected.'],
  avoidWhen: [{ case: 'A pack that is only listed or picked.', use: 'Select' }],
  rules: ['Key it by the pack id so each pack opens with its own draft.', 'Pass the packs and sets already read by the manager.'],
  a11y: ['Every cell of the table is a field, and Enter stays in the field being edited.'],
  buildingBlock: true,
  example: `import type { ComponentProps } from 'react';
import { NamesPackPage } from '@app/views/NamesPackPage';

const Mounted = (props: ComponentProps<typeof NamesPackPage>) => <NamesPackPage {...props} />;
`,
  propsHash: '2b857c751cea5e45',
} satisfies ComponentUsage;

export { usage };
