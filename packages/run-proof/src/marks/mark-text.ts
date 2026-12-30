/* @layer shared-run @kind logic */
import type { ProofMark } from './proof-mark.type';
import { MARK_SIGN } from './marks.constants';

const markText = ({ part, tick, hash }: ProofMark): string => `${MARK_SIGN} ${part} ${tick} ${hash}`;

export { markText };
