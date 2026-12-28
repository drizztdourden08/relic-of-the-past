/* @layer renderer-app @kind logic */
import type { PictureKind } from '@rotp/stream-views';
import type { FrameShot } from '../stream.type';

const held = { shots: new Map<PictureKind, FrameShot>(), stale: new Set<PictureKind>(), listeners: new Set<() => void>() };

const tell = (): void => held.listeners.forEach((listener) => listener());

const frameHub = {
  last: (kind: PictureKind): FrameShot | null => held.shots.get(kind) ?? null,
  restart: (): void => {
    held.stale = new Set(held.shots.keys());
  },
  clear: (): void => {
    held.shots.clear();
    held.stale.clear();
    tell();
  },
  take: (shot: FrameShot): void => {
    const last = held.shots.get(shot.kind);
    if (last && !held.stale.has(shot.kind) && shot.sequence <= last.sequence) return;
    held.stale.delete(shot.kind);
    held.shots.set(shot.kind, shot);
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
