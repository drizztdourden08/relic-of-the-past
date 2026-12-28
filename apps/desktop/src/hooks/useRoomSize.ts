/* @layer renderer-app @kind hook */
import { useLayoutEffect, useRef, useState } from 'react';
import type { RoomSize } from './hooks.type';

const useRoomSize = (): RoomSize => {
  const roomRef = useRef<HTMLElement>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });

  useLayoutEffect(() => {
    const room = roomRef.current;
    if (!room) return undefined;
    const read = (): void => setSize((last) => {
      const next = { width: room.clientWidth, height: room.clientHeight };
      return last.width === next.width && last.height === next.height ? last : next;
    });
    read();
    const observer = new ResizeObserver(read);
    observer.observe(room);
    return () => observer.disconnect();
  }, []);

  return { roomRef, ...size };
};

export { useRoomSize };
