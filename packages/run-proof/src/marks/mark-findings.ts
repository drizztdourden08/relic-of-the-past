/* @layer shared-run @kind logic */
import { frameOfTick } from '../check/frame-of-tick';
import type { ProofFinding } from '../check/proof-result.type';
import type { ProofLog } from '../log/proof-log.type';
import { markHash } from './mark-hash';

const markFindings = async (log: ProofLog): Promise<{ count: number; findings: ProofFinding[] }> => {
  const marks = log.seen.filter(({ isMe }) => isMe).flatMap((own) => own.marks);
  const findings: ProofFinding[] = [];
  let same = { part: 0, frame: 0 };
  for (const mark of marks) {
    const { part, tick, hash } = mark;
    const here = await markHash(log, mark);
    const to = frameOfTick(log.parts[part]?.runs ?? new Uint32Array(), tick);
    if (here === hash) same = { part, frame: to };
    else findings.push({ kind: here === null ? 'no-mark' : 'mark', part, from: same.part === part ? same.frame : 0, to, detail: 'mark' });
  }
  return { count: marks.length - findings.length, findings };
};

export { markFindings };
