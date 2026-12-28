/* @layer renderer-lib @kind logic */
import { wasmStreamFrame } from '@rotp/game-core';
import { packFrame } from './pack-frame';
import { streamPulse } from '../pulse/stream-pulse';
import type { FeedPort, FrameTap, Stop } from '../stream-feed.type';

const createFrameTap = (port: FeedPort): FrameTap => {
  const state: { stop: Stop | null; serial: number } = { stop: null, serial: 0 };
  const onBeat = (): void => {
    const frame = wasmStreamFrame();
    if (frame === null || frame.serial === state.serial) return;
    state.serial = frame.serial;
    const packet = packFrame(frame, performance.timeOrigin + performance.now());
    port.postMessage(packet, [packet]);
  };
  return {
    watch: (wanted) => {
      if (wanted === (state.stop !== null)) return;
      state.stop?.();
      state.stop = wanted ? streamPulse.beat(onBeat) : null;
      state.serial = 0;
    },
  };
};

export { createFrameTap };
