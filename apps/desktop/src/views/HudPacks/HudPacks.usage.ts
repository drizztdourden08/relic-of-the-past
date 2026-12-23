/* @layer renderer-app @kind data */
import type { ComponentUsage } from '@drizztdourden08/tessera';

const usage = {
  job: 'The button of the HUD editor that opens the imported HUDs and the export of the open one.',
  useWhen: ['In the title bar of the HUD editor.'],
  avoidWhen: [{ case: 'A setting that only picks a HUD.', use: 'HudLayoutPicker' }],
  rules: ['Pass the open layout and the actions of the editor as the host.', 'It opens its own dialogs, so it needs no other mount.'],
  a11y: ['Each dialog takes the focus and gives it back to the button when it closes.'],
  buildingBlock: true,
  example: `import type { ComponentProps } from 'react';
import { HudPacks } from '@app/views/HudPacks';

const Mounted = (props: ComponentProps<typeof HudPacks>) => <HudPacks {...props} />;
`,
  propsHash: '2dd897cae29053df',
} satisfies ComponentUsage;

export { usage };
