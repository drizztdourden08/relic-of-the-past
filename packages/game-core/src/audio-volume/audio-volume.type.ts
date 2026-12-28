/* @layer bridge-wasm @kind types */
interface Sdl2Audio {
  audioContext: AudioContext;
  scriptProcessorNode: AudioNode;
}

interface Sdl2ModuleAudio {
  audioContext?: AudioContext;
  audio?: { scriptProcessorNode?: AudioNode };
}

interface MasterAudioTarget {
  ctx: AudioContext;
  node: AudioNode;
}

interface MasterRoute {
  tap: AudioNode | null;
  keepLocal: boolean;
}

export type { MasterRoute, Sdl2Audio, Sdl2ModuleAudio, MasterAudioTarget };
