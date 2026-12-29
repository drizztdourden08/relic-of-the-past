/* @layer renderer-components @kind hook */
import { useEffect, useRef } from 'react';
import { nav } from '@drizztdourden08/brock-react';
import { useHideStore } from '@app/stores/hide-store';

const useCloseOnRound = (): void => {
  const isHiding = useHideStore(({ game, isIn }) => isIn && game?.round.kind === 'hiding');
  const wasHiding = useRef(isHiding);

  useEffect(() => {
    if (isHiding && !wasHiding.current) nav.close();
    wasHiding.current = isHiding;
  }, [isHiding]);
};

export { useCloseOnRound };
