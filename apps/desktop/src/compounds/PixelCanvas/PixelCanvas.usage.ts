/* @layer renderer-app @kind data */
import type { ComponentUsage } from '@drizztdourden08/tessera';

const usage = {
  job: 'Shows one small picture enlarged pixel by pixel, with lines on every tile, and reports where the pointer draws.',
  useWhen: ['As the drawing surface of a sprite editor.', 'To show game art enlarged next to the picture being drawn.'],
  avoidWhen: [{ case: 'A small picture in a list or a card.', use: 'PixelThumbnail' }],
  rules: [
    'Pass the picture as plain pixels; the canvas holds no picture of its own.',
    'Pass onStroke only when the picture may be drawn on.',
    'Pass under to show another picture faintly below this one.',
    'Pass cellSize, the side of a tile in pixels, for the tile lines, and mark to frame one square of the picture.',
  ],
  a11y: ['Pass label, the name of the picture, which the canvas announces.'],
  buildingBlock: true,
  example: `import type { ComponentProps } from 'react';
import { PixelCanvas } from '@app/compounds/PixelCanvas';

const Mounted = (props: ComponentProps<typeof PixelCanvas>) => <PixelCanvas {...props} />;
`,
  propsHash: '5032e49bf8eee712',
} satisfies ComponentUsage;

export { usage };
