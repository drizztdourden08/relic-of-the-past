/* @layer renderer-hud @kind hook */
import { useSyncExternalStore } from 'react';
import { gameI18n } from '@app/shell/game-locale';

const gameTag = (): string => gameI18n.locale;

const useGameTag = (): string => useSyncExternalStore(gameI18n.subscribe, gameTag, gameTag);

export { useGameTag };
