/* @layer renderer-hud @kind hook */
import { useEffect } from 'react';
import { useMapPageStore } from '@app/stores/map-page-store';
import { FLOOR_ADDRESS, ROOM_ADDRESS } from '../LayoutMenuView.constants';

const numberIn = (address: RegExp, focus: string | null): number | null => {
  const found = focus === null ? undefined : address.exec(focus)?.[1];
  return found === undefined ? null : Number(found);
};

const useMapPageFocus = (focus: string | null, isByMouse: () => boolean): void => {
  const { pointAt, showFloor, reset } = useMapPageStore.getState();
  const room = numberIn(ROOM_ADDRESS, focus);
  const floor = numberIn(FLOOR_ADDRESS, focus);

  useEffect(() => { if (room !== null) pointAt(room, !isByMouse()); }, [isByMouse, pointAt, room]);

  useEffect(() => { if (floor !== null) showFloor(floor); }, [floor, showFloor]);

  useEffect(() => reset, [reset]);
};

export { useMapPageFocus };
