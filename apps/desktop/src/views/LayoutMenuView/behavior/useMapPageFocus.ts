/* @layer renderer-hud @kind hook */
import { useEffect } from 'react';
import { ROOM_ENTRY } from '@app/game/map-view';
import { useMapPageStore } from '@app/stores/map-page-store';

const ROOM_ADDRESS = new RegExp(`#${ROOM_ENTRY}(\\d+)`);

const useMapPageFocus = (focus: string | null): void => {
  const { lookAt, reset } = useMapPageStore.getState();
  const room = focus === null ? undefined : ROOM_ADDRESS.exec(focus)?.[1];

  useEffect(() => { if (room !== undefined) lookAt(Number(room)); }, [lookAt, room]);

  useEffect(() => reset, [reset]);
};

export { useMapPageFocus };
