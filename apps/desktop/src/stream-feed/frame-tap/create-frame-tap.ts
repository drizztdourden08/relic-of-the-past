/* @layer renderer-lib @kind logic */
import { wasmFreeOriginalFrame, wasmStreamBareFrame, wasmStreamFrame } from '@rotp/game-core';
import type { StreamPicture } from '@rotp/game-core';
import { BINARY_KIND } from '@rotp/stream-views';
import type { PictureKind } from '@rotp/stream-views';
import { streamPulse } from '../pulse/stream-pulse';
import { NO_FRAMES } from '../stream-feed.constants';
import type { FeedPort, FrameTap, FrameWish, Stop } from '../stream-feed.type';
import { glowFrameNow } from './glow-frame-now';
import { createFramePacker } from './create-frame-packer';
import { cutToWindow } from './cut-to-window';
import { wholeFrame } from './whole-frame';

const createFrameTap = (port: FeedPort): FrameTap => {
  const state: { stop: Stop | null; wish: FrameWish; serial: number; glowSerial: number } = {
    stop: null, wish: NO_FRAMES, serial: 0, glowSerial: 0,
  };
  const packFrame = createFramePacker();
  const post = (kind: PictureKind, picture: StreamPicture): void => {
    const packet = packFrame(kind, cutToWindow(picture), Date.now());
    port.postMessage(packet);
  };
  const postGlow = (): void => {
    const glow = glowFrameNow();
    if (glow === null || glow.serial === state.glowSerial) return;
    state.glowSerial = glow.serial;
    post(BINARY_KIND.clean, wholeFrame(glow, true));
  };
  const onBeat = (): void => {
    const drawn = wasmStreamFrame();
    if (drawn === null || drawn.serial === state.serial) return;
    state.serial = drawn.serial;
    postGlow();
    const picture = wholeFrame(drawn);
    if (state.wish.frames) post(BINARY_KIND.frame, picture);
    if (state.wish.bare) post(BINARY_KIND.bare, wasmStreamBareFrame(picture));
  };
  return {
    watch: ({ frames, bare }) => {
      if (frames === state.wish.frames && bare === state.wish.bare) return;
      state.stop?.();
      state.wish = { frames, bare };
      state.serial = 0;
      state.glowSerial = 0;
      state.stop = frames || bare ? streamPulse.beat(onBeat) : null;
      if (state.stop === null) wasmFreeOriginalFrame();
    },
  };
};

export { createFrameTap };
