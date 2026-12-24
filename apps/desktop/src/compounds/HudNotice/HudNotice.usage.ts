/* @layer renderer-app @kind data */
import type { ComponentUsage } from '@drizztdourden08/tessera';

const usage = {
  job: 'One notice over the game picture, drawn with the notice design of a HUD layout.',
  useWhen: ['A play view shows a check, an item or a connection notice while a layout with a notice design is on.'],
  avoidWhen: [{ case: 'A notice in a screen or a widget.', use: 'Toast' }],
  rules: ['Pass the scale of the game picture.', 'Pass the timing of the design, or the one of its banner.'],
  a11y: ['The view that mounts it names the notice for assistive tech.'],
  buildingBlock: true,
  example: `import type { ComponentProps } from 'react';
import { HudNotice } from '@app/compounds/HudNotice';

const Mounted = (props: ComponentProps<typeof HudNotice>) => <HudNotice {...props} />;
`,
  propsHash: 'b196ad1713b408b5',
} satisfies ComponentUsage;

export { usage };
