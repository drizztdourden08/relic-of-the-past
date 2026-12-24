/* @layer renderer-app @kind data */
import type { ComponentUsage } from '@drizztdourden08/tessera';

const usage = {
  job: 'A place to hand over a file: a drop zone, with an optional switch to a link field and an optional table of the known ROMs.',
  useWhen: ['An import form or a wizard step that takes a file, or a file or a link.'],
  avoidWhen: [{ case: 'A drop zone alone, with no link and no ROM table.', use: 'DropZone' }],
  rules: [
    'Pass onFiles; it receives the dropped or chosen files.',
    'Pass onUrlChange to offer the link mode; without it only the drop zone shows.',
    'Pass roms to list the known ROMs under the field.',
  ],
  a11y: ['The mode switch, the drop zone and the link field are Tessera controls with their own labels.'],
  buildingBlock: true,
  example: `import type { ComponentProps } from 'react';
import { UploadField } from '@app/compounds/UploadField';

const Mounted = (props: ComponentProps<typeof UploadField>) => <UploadField {...props} />;
`,
  propsHash: 'adc5280b2b615815',
} satisfies ComponentUsage;

export { usage };
