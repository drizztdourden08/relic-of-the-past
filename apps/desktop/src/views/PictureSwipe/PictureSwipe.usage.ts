/* @layer renderer-app @kind data */
import type { ComponentUsage } from '@drizztdourden08/tessera';

const usage = {
  job: 'The game as it was drawn originally, laid over the improved picture, with the ribbon that carries the border from left to right.',
  useWhen: ['Once, inside the game layer, over the canvases of light, water and weather and under the HUD.'],
  avoidWhen: [{ case: 'A drawing of its own that does not follow the game picture.', use: 'Canvas' }],
  rules: ['Pass the canvas the game draws on and the size of the picture in pixels.', 'swapPicture() starts and turns the swipe; this view only draws it.'],
  a11y: ['The word is a status. When less motion is asked for, the picture changes at once.'],
  tree: { path: ['something over the page', 'a dialog with its own layout'], rule: 'The original picture beside the improved one.' },
  example: `import { PictureSwipe } from '@app/views/PictureSwipe';\nimport type { PictureSwipeProps } from '@app/views/PictureSwipe/PictureSwipe.type';\n\nconst Shown = ({ gameCanvasRef }: PictureSwipeProps) => <PictureSwipe gameCanvasRef={gameCanvasRef} width={512} height={448} />;\n`,
  propsHash: '166de2546529b168',
} satisfies ComponentUsage;

export { usage };
