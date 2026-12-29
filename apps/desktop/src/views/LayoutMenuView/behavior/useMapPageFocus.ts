/* @layer renderer-hud @kind hook */
import { useEffect } from 'react';
import { useMapPageStore } from '@app/stores/map-page-store';
import { ROOM_ADDRESS } from '../LayoutMenuView.constants';

const useMapPageFocus = (focus: string | null): void => {
  const { lookAt, reset } = useMapPageStore.getState();
  const room = focus === null ? undefined : ROOM_ADDRESS.exec(focus)?.[1];

  useEffect(() => { if (room !== undefined) lookAt(Number(room)); }, [lookAt, room]);

  useEffect(() => reset, [reset]);
};

export { useMapPageFocus };
