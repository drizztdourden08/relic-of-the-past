/* @layer renderer-lib @kind types */
import type { MasterTap } from '@rotp/game-core';

interface SoundFeedDeps {
  post: (packet: ArrayBuffer) => void;
  handOver: (port: MessagePort) => void;
}

interface SoundWant {
  wanted: boolean;
  keepLocal: boolean;
}

interface SoundFeed {
  apply: (want: SoundWant) => void;
  stop: () => void;
}

interface TapSource {
  context: AudioContext;
  bufferMs: number;
}

interface SoundTap {
  context: AudioContext;
  inputs: MasterTap;
  detach: () => void;
}

interface FeedState {
  want: SoundWant;
  tap: SoundTap | null;
  attaching: AudioContext | null;
  retry: ReturnType<typeof setTimeout> | null;
  isStopped: boolean;
}

export type { FeedState, SoundFeed, SoundFeedDeps, SoundTap, TapSource };
