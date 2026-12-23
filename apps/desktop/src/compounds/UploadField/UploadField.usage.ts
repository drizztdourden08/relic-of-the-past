/* @layer renderer-components @kind data */
import type { ComponentUsage } from '@drizztdourden08/tessera';

const usage = {
  job: 'A drop zone for one or more files that can also take a link to the file.',
  useWhen: [
    'When a wizard step takes a ROM, a pack or a sprite from the disk.',
    'When the same step also accepts a web address of the file.',
  ],
  avoidWhen: [{ case: 'A plain drop area with no link and no ROM list.', use: 'DropZone' }],
  rules: [
    'Pass onUrlChange to offer the link choice. Without it only the drop zone shows.',
    'Pass roms to list the accepted ROMs and which ones the player has.',
    'Put the button that starts the download in urlAction.',
  ],
  a11y: ['The choice between a file and a link is a segmented control the arrow keys move through.'],
  buildingBlock: true,
  example: `import { UploadField } from '@app/compounds/UploadField';

const PackFile = ({ onFiles }: { onFiles: (files: File[]) => void }) => (
  <UploadField accept={['.zip']} label="Drop a pack here" onFiles={onFiles} />
);
`,
  propsHash: 'adc5280b2b615815',
} satisfies ComponentUsage;

export { usage };
