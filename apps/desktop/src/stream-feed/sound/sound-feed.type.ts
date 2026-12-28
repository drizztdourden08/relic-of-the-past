/* @layer renderer-lib @kind types */
interface SoundFeedDeps {
  post: (packet: ArrayBuffer) => void;
}

interface SoundWant {
  wanted: boolean;
  keepLocal: boolean;
}

interface SoundFeed {
  apply: (want: SoundWant) => void;
  stop: () => void;
}

interface TapChunk {
  packet: ArrayBuffer;
  position: number;
  sampleFrames: number;
}

interface SoundTap {
  context: AudioContext;
  node: AudioWorkletNode;
  detach: () => void;
}

export type { SoundFeed, SoundFeedDeps, SoundTap, SoundWant, TapChunk };
