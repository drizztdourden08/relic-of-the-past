/* @layer renderer-components @kind logic */
import { nav } from '@drizztdourden08/brock-react';
import { HIDE_AND_SEEK_SCREEN } from '@app/hide-draft';
import { useHideStore } from '@app/stores/hide-store';

const openWhenJoined = (): void => {
  const stop = useHideStore.subscribe(({ me }) => {
    if (me === null) return;
    stop();
    nav.open(HIDE_AND_SEEK_SCREEN);
  });
};

export { openWhenJoined };
