/* @layer renderer-hud @kind constants */
import type { HudMenuEntry } from '@rotp/hud';

const EMPTY: Pick<HudMenuEntry, 'numbers' | 'texts'> = {
  numbers: { owned: 0 }, texts: { name: '', text: '', group: '', picture: '', missing: '' },
};

export { EMPTY };
