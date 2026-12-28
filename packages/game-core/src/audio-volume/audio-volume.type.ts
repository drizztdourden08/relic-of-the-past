/* @layer bridge-wasm @kind types */
type GameSoundNode = AudioNode & { readonly bufferSize: number };

interface Sdl2Audio {
  audioContext: AudioContext;
  scriptProcessorNode: GameSoundNode;
}

interface Sdl2ModuleAudio {
  audioContext?: AudioContext;
  audio?: { scriptProcessorNode?: GameSoundNode };
}

interface MasterAudioTarget {
  ctx: AudioContext;
  node: AudioNode;
  bufferMs: number;
}

interface MasterRoute {
  tap: AudioNode | null;
  keepLocal: boolean;
}

export type { GameSoundNode, MasterRoute, Sdl2Audio, Sdl2ModuleAudio, MasterAudioTarget };
