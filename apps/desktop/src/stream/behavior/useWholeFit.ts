/* @layer renderer-app @kind hook */
import { useLayoutEffect, useRef } from 'react';
import type { RefObject } from 'react';
import { FIT_LIMITS } from '../stream.constants';
import type { LeastRoom } from '../stream.type';

interface WholeFit {
  roomRef: RefObject<HTMLElement | null>;
  drawnRef: RefObject<HTMLElement | null>;
}

const place = (drawn: HTMLElement, { clientWidth, clientHeight }: HTMLElement, scale: number): void => {
  drawn.style.width = `${clientWidth / scale}px`;
  drawn.style.height = `${clientHeight / scale}px`;
  drawn.style.transform = `scale(${scale})`;
};

const isWhole = ({ firstElementChild: page }: HTMLElement): boolean =>
  page === null || (page.scrollHeight <= page.clientHeight + 1 && page.scrollWidth <= page.clientWidth + 1);

const fitWhole = (room: HTMLElement, drawn: HTMLElement, { width, height }: LeastRoom): void => {
  if (room.clientWidth === 0 || room.clientHeight === 0) return;
  const most = Math.min(FIT_LIMITS.most, room.clientWidth / width, room.clientHeight / height);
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

const useWholeFit = ({ width, height }: LeastRoom): WholeFit => {
  const roomRef = useRef<HTMLElement>(null);
  const drawnRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const room = roomRef.current;
    const drawn = drawnRef.current;
    if (!room || !drawn) return undefined;
    const fit = (): void => fitWhole(room, drawn, { width, height });
    fit();
    const sizes = new ResizeObserver(fit);
    sizes.observe(room);
    const changes = new MutationObserver(fit);
    changes.observe(drawn, { childList: true, subtree: true });
    return () => {
      sizes.disconnect();
      changes.disconnect();
    };
  }, [width, height]);

  return { roomRef, drawnRef };
};

export { useWholeFit };
