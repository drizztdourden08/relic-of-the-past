/* @layer renderer-app @kind hook */
import { useLayoutEffect, useRef, useState } from 'react';
import type { RoomSize } from '../InventoryRoute.type';

const useRoomSize = (): RoomSize => {
  const roomRef = useRef<HTMLElement>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });

  useLayoutEffect(() => {
    const room = roomRef.current;
    if (!room) return undefined;
    const read = (): void => setSize({ width: room.clientWidth, height: room.clientHeight });
    read();
    const observer = new ResizeObserver(read);
    observer.observe(room);
    return () => observer.disconnect();
  }, []);

  return { roomRef, ...size };
};

export { useRoomSize };
