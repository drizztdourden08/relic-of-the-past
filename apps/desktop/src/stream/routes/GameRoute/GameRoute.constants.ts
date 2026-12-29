/* @layer renderer-app @kind constants */
import { BINARY_KIND } from '@rotp/stream-views';
import type { GlowSource, ShadowSource } from '@app/views/GameLayer/behavior/picture-source.type';
import { frameHub } from '../../feed/frame-hub';
import { useStreamStore } from '../../store/useStreamStore';

const CANVAS_KEY = 0;

const viewport = () => useStreamStore.getState().slices.viewport?.info ?? null;

const project = () => useStreamStore.getState().slices.picture?.shadowProject ?? null;

const watched = { changed: false };

const cleanFrame: GlowSource['cleanFrame'] = () => {
  const shot = frameHub.last(BINARY_KIND.clean);
  if (!shot) return null;
  const { width, height, pixels } = shot;
  return { width, height, data: new Uint8Array(pixels.buffer, pixels.byteOffset, pixels.byteLength) };
};

const FEED_GLOW_SOURCE: GlowSource = {
  viewport,
  cleanFrame,
  drawn: () => undefined,
};

const FEED_SHADOW_SOURCE: ShadowSource = {
  viewport,
  loadProject: () => Promise.resolve(project()),
  watchProject: (set) => useStreamStore.subscribe((state, before) => {
    if (state.slices.picture?.shadowProject === before.slices.picture?.shadowProject) return;
    watched.changed = true;
    set(project());
  }),
  isDirty: () => {
    const { changed } = watched;
    watched.changed = false;
    return changed;
  },
  debugMode: () => false,
};

export { CANVAS_KEY, FEED_GLOW_SOURCE, FEED_SHADOW_SOURCE };
