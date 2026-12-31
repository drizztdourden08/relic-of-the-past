/* @layer shared-asset-extraction @kind types */
type CartridgeTone = { sound: number; song: number };

type ToneEnvelopeStep = { frames: number; target: number };

type ToneInstrument = {
  sample: Buffer;
  rate: number;
  loopStart: number;
  loopEnd: number;
  envelope: ToneEnvelopeStep[];
  release: number;
  nativeKey: number;
};

type ToneSlide = { fromKey: number; frames: number };

type ToneNote = { frame: number; key: number; velocity: number; slide: ToneSlide | null };

type ToneVoice = { bank: number; program: number; notes: ToneNote[]; releaseFrame: number };

type SongState = {
  next: () => number;
  voices: ToneVoice[];
  frame: number;
  bank: number;
  program: number;
  volume: number;
  tied: boolean;
  length: number;
  velocity: number;
  rest: number;
  slide: { key: number; share: number; isOnce: boolean } | null;
  startTrack: (offset: number) => void;
};

export type { CartridgeTone, SongState, ToneEnvelopeStep, ToneInstrument, ToneNote, ToneVoice };
