/* @layer renderer-hud @kind logic */
import { createContext } from 'react';
import type { ItemArt } from '../PauseItemSlot.type';

const ItemArtContext = createContext<ItemArt>('hud');

export { ItemArtContext };
