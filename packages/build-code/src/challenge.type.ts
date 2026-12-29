/* @layer packages @kind types */
type ChallengeRefusal = 'method' | 'ranges' | 'too-much' | 'unknown-file' | 'outside-file';

type ChallengeAnswer = { hash: string } | { refused: ChallengeRefusal };

export type { ChallengeAnswer, ChallengeRefusal };
