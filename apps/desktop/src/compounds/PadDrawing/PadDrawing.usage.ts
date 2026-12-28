/* @layer renderer-app @kind data */
import type { ComponentUsage } from '@drizztdourden08/tessera';

const usage = {
  job: 'A drawn controller of one family with every button, stick, trigger and extra key, lit from a live state.',
  useWhen: ['A screen, a widget or a HUD menu shows a controller without names around it.'],
  avoidWhen: [
    { case: 'The controller with a name and a value beside each part.', use: 'PadOverlay' },
    { case: 'One button in a line of text.', use: 'InputGlyph' },
  ],
  rules: [
    'Pass the look of the pad and the parts of padPartsOf; the same parts and state fit PadOverlay.',
    'It fills the box it is in. Set the tokens of its lines and inks on a parent to recolor it.',
  ],
  a11y: ['It is a figure named by label; the drawing itself is hidden from screen readers.'],
  tree: { path: ['data', 'controller or keyboard input', 'a blank controller to draw on'], rule: 'The controller of the app, drawn and lit.' },
  example: `import type { ComponentProps } from 'react';
import { PadDrawing } from '@app/compounds/PadDrawing';

const Mounted = (props: ComponentProps<typeof PadDrawing>) => <PadDrawing {...props} />;
`,
  propsHash: 'c9cac1316c09f500',
} satisfies ComponentUsage;

export { usage };
