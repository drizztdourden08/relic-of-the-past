/* @layer bridge-wasm @kind logic */
import { useSpritePacksStore } from '@app/stores/sprite-packs-store';
import { NO_KEY } from './sprite-packs.constants';
import type { SpritePackChoice } from './sprite-packs.type';

const spritesKey = ({ romFile, packIds }: SpritePackChoice): string =>
  (packIds.length === 0 ? NO_KEY : [romFile, String(useSpritePacksStore.getState().revision), ...packIds].join('\n'));

export { spritesKey };
