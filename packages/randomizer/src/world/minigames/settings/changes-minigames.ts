/* @layer shared-game @kind logic */
import type { MinigameSettings } from './minigame-settings.type';

const changesMinigames = ({ lists, prices, archery, maze }: MinigameSettings): boolean =>
  Object.keys(lists).length > 0 || Object.keys(prices).length > 0 || archery !== undefined || maze !== undefined;

export { changesMinigames };
