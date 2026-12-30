/* @layer shared-run @kind types */
interface ProofMark {
  part: number;
  tick: number;
  hash: string;
}

interface SeenMark extends ProofMark {
  at: number;
}

interface SeenMarks {
  member: string;
  name: string;
  isMe: boolean;
  marks: SeenMark[];
}

export type { ProofMark, SeenMark, SeenMarks };
