/* @layer renderer-app @kind data */
import type { ComponentUsage } from '@drizztdourden08/tessera';

const usage = {
  job: 'The sprite studio: the list of everything a sprite pack can replace, the editor of one sprite, and the export and package dialogs.',
  useWhen: ['As the body of the sprite studio screen, in a window of 1920 by 1080 or larger.'],
  avoidWhen: [{ case: 'The sprite of the player.', use: 'PlayerSpriteStudio' }],
  rules: [
    'Pass host: the packs, the game art reader and the actions; the view keeps no pack of its own.',
    'Keep loadGameArt the same function between renders, or every picture loads again.',
    'Leave seeInGame, bxel and sharePack out until they exist; their buttons then stay off.',
    'Set bxel.follow while a sprite is open in Bxel, with the last return of it, and the editor shows what came back.',
    'Pass targets only to show other targets than the records of the game.',
  ],
  a11y: ['Each card, pose and color is a button with its name, and the dialogs close on Escape.'],
  tree: { path: ['a full screen view', 'one big custom surface, such as calibration'], rule: 'The sprite studio.' },
  example: `import { SpriteStudio, useSampleHost } from '@app/views/SpriteStudio';

const Layer = () => <SpriteStudio host={useSampleHost()} />;
`,
  propsHash: '0000000000000000',
} satisfies ComponentUsage;

export { usage };
