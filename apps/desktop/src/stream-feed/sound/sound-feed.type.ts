/* @layer renderer-lib @kind types */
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
  node: AudioWorkletNode;
  detach: () => void;
}

export type { SoundFeed, SoundFeedDeps, SoundTap, SoundWant, TapSource };
