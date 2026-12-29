/* @layer renderer-components @kind constants */
import type { HudListName } from '@rotp/hud';

const LIST_IDS: Partial<Record<HudListName, readonly string[]>> = {
  basket: ['basket'],
  bottles: ['bottle-1', 'bottle-2', 'bottle-3', 'bottle-4'],
  bows: ['bow-0', 'bow-1'],
  crystals: ['crystal-1', 'crystal-2', 'crystal-3', 'crystal-4', 'crystal-5', 'crystal-6', 'crystal-7'],
  'dungeon-items': ['map', 'compass', 'big-key'],
  gear: ['sword', 'shield', 'mail', 'gloves', 'bow'],
  gloves: ['glove-1', 'glove-2'],
  hints: ['confirm', 'cancel', 'face-left', 'face-top', 'pause', 'pages', 'slot-any'],
  items: [
    'bow', 'boomerang', 'hookshot', 'bombs', 'magic-powder', 'mushroom', 'fire-rod', 'ice-rod', 'lamp', 'hammer',
    'flute', 'bug-net', 'book', 'shovel', 'somaria', 'byrna', 'cape', 'mirror',
  ],
  mails: ['mail-0', 'mail-1', 'mail-2'],
  medallions: ['bombos', 'ether', 'quake'],
  passives: ['boots', 'flippers', 'moon-pearl', 'half-magic'],
  pendants: ['pendant-green', 'pendant-blue', 'pendant-red'],
  roles: ['action', 'cancel'],
  shields: ['shield-1', 'shield-2', 'shield-3'],
  'sword-parts': ['sword-part-green', 'sword-part-red', 'sword-part-blue', 'sword-part-purple'],
  swords: ['sword-1', 'sword-2', 'sword-3', 'sword-4'],
};

export { LIST_IDS };
