/* @layer shared-game @kind types */
import type { GroveOpens } from '../../grove/grove.type';
import type { PriceSetting } from '../minigame.type';
import type { GroveGameId, ListGameSettings } from './minigame-settings.type';

interface GroveGameSetting {
  id: GroveGameId;
  opens: GroveOpens;
  list: ListGameSettings | undefined;
  price: PriceSetting | undefined;
}

export type { GroveGameSetting };
