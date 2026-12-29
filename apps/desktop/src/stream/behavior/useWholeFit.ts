/* @layer renderer-app @kind hook */
import { useLayoutEffect, useRef } from 'react';
import { FIT_LIMITS } from '../stream.constants';
import type { LeastRoomWish, WholeFit } from '../stream.type';
import { roomScale } from './room-scale';

const place = (drawn: HTMLElement, { clientWidth, clientHeight }: HTMLElement, scale: number): void => {
  drawn.style.width = `${clientWidth / scale}px`;
  drawn.style.height = `${clientHeight / scale}px`;
  drawn.style.transform = `scale(${scale})`;
};

const isWhole = ({ firstElementChild: page }: HTMLElement): boolean =>
  page === null || (page.scrollHeight <= page.clientHeight + 1 && page.scrollWidth <= page.clientWidth + 1);

const fitWhole = (room: HTMLElement, drawn: HTMLElement, least: LeastRoomWish): void => {
  const size = { width: room.clientWidth, height: room.clientHeight };
  if (size.width === 0 || size.height === 0) return;
  const most = roomScale(size, typeof least === 'function' ? least(size) : least);
  place(drawn, room, most);
  if (isWhole(drawn)) return;
  const range = { low: most * FIT_LIMITS.leastShare, high: most };
  for (let step = 0; step < FIT_LIMITS.steps; step += 1) {
    const scale = (range.low + range.high) / 2;
    place(drawn, room, scale);
    if (isWhole(drawn)) range.low = scale;
    else range.high = scale;
  }
  place(drawn, room, range.low);
};

const useWholeFit = (least: LeastRoomWish): WholeFit => {
  const roomRef = useRef<HTMLElement>(null);
  const drawnRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const room = roomRef.current;
    const drawn = drawnRef.current;
    if (!room || !drawn) return undefined;
    const fit = (): void => fitWhole(room, drawn, least);
    fit();
    const sizes = new ResizeObserver(fit);
    sizes.observe(room);
    const changes = new MutationObserver(fit);
    changes.observe(drawn, { childList: true, subtree: true });
    drawn.addEventListener('load', fit, true);
    document.fonts.addEventListener('loadingdone', fit);
    return () => {
      sizes.disconnect();
      changes.disconnect();
      drawn.removeEventListener('load', fit, true);
      document.fonts.removeEventListener('loadingdone', fit);
    };
  }, [least]);

  return { roomRef, drawnRef };
};

export { useWholeFit };
