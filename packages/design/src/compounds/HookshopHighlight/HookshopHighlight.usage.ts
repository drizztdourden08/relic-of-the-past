/* @layer renderer-components @kind data */
import type { ComponentUsage } from '@drizztdourden08/tessera';

const usage = {
  job: 'The Hookshop picture: the robot, its hookshot and the stamped bag it catches, drawn from pixel sprites at one pixel size.',
  useWhen: ['The welcome banner of the Hookshop in the desktop app and on the site.'],
  avoidWhen: [{ case: 'A small icon of the Hookshop.', use: 'Image' }],
  rules: [
    'Set pixelSize to the screen pixels of one sprite pixel; the default is 4.',
    'Pass the label in the language of the page.',
    'Size the picture with className, never with inline styles.',
  ],
  a11y: ['It is one image whose label names the mascot and what it does; the sprites inside are hidden from assistive tools.'],
  buildingBlock: true,
  example: `import { ENGLISH_PACK_WORDS, HookshopHighlight } from '@rotp/design/packs';\n\nconst Welcome = () => <HookshopHighlight label={ENGLISH_PACK_WORDS.highlight} pixelSize={3} />;\n`,
  propsHash: 'f686b782636d8ce5',
} satisfies ComponentUsage;

export { usage };
