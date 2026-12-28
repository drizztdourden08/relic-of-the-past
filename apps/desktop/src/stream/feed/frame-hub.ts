/* @layer renderer-app @kind logic */
import type { PictureKind } from '@rotp/stream-views';
import { WAITING_FRAMES } from '../stream.constants';
import type { FrameShot } from '../stream.type';

const held = {
  shots: new Map<PictureKind, FrameShot>(), waiting: new Map<PictureKind, FrameShot[]>(), stale: new Set<PictureKind>(), listeners: new Set<() => void>(),
};

const tell = (): void => held.listeners.forEach((listener) => listener());

const queueOf = (kind: PictureKind): FrameShot[] => {
  const queue = held.waiting.get(kind) ?? [];
  held.waiting.set(kind, queue);
  return queue;
};

const frameHub = {
  last: (kind: PictureKind): FrameShot | null => held.shots.get(kind) ?? null,
  next: (kind: PictureKind): FrameShot | null => queueOf(kind).shift() ?? null,
  hasNext: (kind: PictureKind): boolean => queueOf(kind).length > 0,
  restart: (): void => {
    held.stale = new Set(held.shots.keys());
  },
  clear: (): void => {
    held.shots.clear();
    held.waiting.clear();
    held.stale.clear();
    tell();
  },
  take: (shot: FrameShot): void => {
    const last = held.shots.get(shot.kind);
    if (last && !held.stale.has(shot.kind) && shot.sequence <= last.sequence) return;
    held.stale.delete(shot.kind);
    held.shots.set(shot.kind, shot);
    const queue = queueOf(shot.kind);
    queue.push(shot);
    if (queue.length > WAITING_FRAMES) queue.shift();
    tell();
  },
  listen: (listener: () => void): (() => void) => {
    held.listeners.add(listener);
    return () => {
      held.listeners.delete(listener);
    };
  },
};

export { frameHub };
