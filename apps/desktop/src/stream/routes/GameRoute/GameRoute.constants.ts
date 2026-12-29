/* @layer renderer-app @kind constants */
import { BINARY_KIND } from '@rotp/stream-views';
import type { GlowSource } from '@app/views/GameLayer/behavior/picture-source.type';
import { frameHub } from '../../feed/frame-hub';
import { useStreamStore } from '../../store/useStreamStore';

const CANVAS_KEY = 0;

const viewport = () => useStreamStore.getState().slices.viewport?.info ?? null;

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

export { CANVAS_KEY, FEED_GLOW_SOURCE };
