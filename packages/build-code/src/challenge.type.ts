/* @layer packages @kind types */
interface ByteRange {
  file: string;
  from: number;
  to: number;
}

interface BuildChallenge {
  nonce: string;
  ranges: ByteRange[];
}

type ChallengeRefusal = 'nonce' | 'ranges' | 'too-much' | 'unknown-file' | 'outside-file';

type ChallengeAnswer = { answer: string } | { refused: ChallengeRefusal };

export type { BuildChallenge, ByteRange, ChallengeAnswer, ChallengeRefusal };
