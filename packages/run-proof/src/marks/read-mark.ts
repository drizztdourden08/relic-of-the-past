/* @layer shared-run @kind logic */
import type { ProofMark } from './proof-mark.type';
import { MARK_TEXT } from './marks.constants';

const readMark = (text: string | undefined): ProofMark | null => {
  const [, part, tick, hash] = MARK_TEXT.exec(text ?? '') ?? [];
  return hash === undefined ? null : { part: Number(part), tick: Number(tick), hash };
};

export { readMark };
