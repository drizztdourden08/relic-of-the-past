/* @layer renderer-hud @kind hook */
import { useContext } from 'react';
import { ItemArtContext } from './item-art-context';
import { itemFile } from './item-file';

const useItemFile = (): ((sprite: string) => string) => {
  const art = useContext(ItemArtContext);
  return (sprite) => itemFile(sprite, art);
};

export { useItemFile };
