/* @layer renderer-lib @kind logic */
import type { SpriteTargetRecord } from '@rotp/game-data';
import type { ItemPlace } from '../SpriteStudio.type';
import { MENU_PICTURE_PREFIX } from '../SpriteStudio.constants';

const itemPlaces = ({ item, cast }: SpriteTargetRecord): ItemPlace[] => {
  if (!item) return [];
  const inMenu = item.pictures.some(({ files }) => files.some((file) => file.startsWith(MENU_PICTURE_PREFIX)));
  return [
    ...(inMenu ? ['menu' as const] : []),
    ...(cast.some(({ by }) => by === 'item') ? ['held' as const] : []),
    ...(cast.some(({ by }) => by === 'sprite') ? ['ground' as const] : []),
  ];
};

export { itemPlaces };
