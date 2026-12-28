/* @layer renderer-appshell @kind hook */
import { useActiveNames } from '@app/game/record-text';
import { useSpritePacksInGame } from '@app/game/sprite-packs';

const useGamePacks = (isGameRunning: boolean): void => {
  useActiveNames();
  useSpritePacksInGame(isGameRunning);
};

export { useGamePacks };
