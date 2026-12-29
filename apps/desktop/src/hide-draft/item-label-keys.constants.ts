/* @layer renderer-app @kind constants */
import type { RoundItem } from '@rotp/navigation';

const ITEM_LABEL_KEYS = {
  'bow': 'bow', 'boomerang': 'boomerang', 'hookshot': 'hookshot', 'bombs': 'bombs', 'powder': 'powder', 'fire-rod': 'fireRod', 'ice-rod': 'iceRod',
  'bombos': 'bombos', 'ether': 'ether', 'quake': 'quake', 'lamp': 'lamp', 'hammer': 'hammer', 'flute': 'flute', 'net': 'bugNet', 'book': 'book',
  'bottles': 'bottle', 'somaria': 'caneSomaria', 'byrna': 'caneByrna', 'cape': 'cape', 'mirror': 'mirror',
} as const satisfies Record<RoundItem, string>;

export { ITEM_LABEL_KEYS };
