/* @layer shared-types @kind logic */
import type { GameSettings } from './settings.type';

const extraDungeonOn = (settings: Pick<GameSettings, 'extraDungeon' | 'vanillaSafe'>): boolean =>
  !settings.vanillaSafe && settings.extraDungeon === true;

export { extraDungeonOn };
