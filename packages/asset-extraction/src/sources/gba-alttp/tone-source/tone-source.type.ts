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

type ToneVoice = { program: number; notes: ToneNote[]; releaseFrame: number };

export type { CartridgeTone, ToneEnvelopeStep, ToneInstrument, ToneNote, ToneSlide, ToneVoice };
