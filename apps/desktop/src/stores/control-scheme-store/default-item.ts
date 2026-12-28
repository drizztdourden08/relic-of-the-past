/* @layer renderer-stores @kind logic */
import type { GameSettings } from '@rotp/features';
import { useGameUIStore } from '../game-ui-store';
import { usesDefaultButtons } from './uses-default-buttons';

const defaultItem = (settings: GameSettings): number =>
  usesDefaultButtons(settings) ? useGameUIStore.getState().hostMenu.activeItem : 0;

export { defaultItem };
