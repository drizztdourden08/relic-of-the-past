/* @layer renderer-appshell @kind hook */
import { useEffect } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { keepFinishedGame, mayOfferNewGame } from '@app/game/save-states';
import type {} from './useNewGameOffer.type';

const useNewGameOffer = (): void => {
  const t = useT();

  useEffect(() => {
    const keep = (): void => {
      const name = t('views-game-session:save.finished', { time: new Date().toLocaleString() });
      window.setTimeout(() => void keepFinishedGame(name));
    };
    window.__mayOfferNewGame = mayOfferNewGame;
    window.__onKeepFinishedGame = keep;
    return () => {
      if (window.__onKeepFinishedGame !== keep) return;
      window.__mayOfferNewGame = null;
      window.__onKeepFinishedGame = null;
    };
  }, [t]);
};

export { useNewGameOffer };
