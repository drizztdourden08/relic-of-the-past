/* @layer shared-run @kind logic */
import type { RunRecord } from '../record/run-record.type';
import { lastLink } from './last-link';
import { shortCode } from './short-code';

const liveCode = (run: RunRecord): string => run.code ?? shortCode(lastLink(run));

export { liveCode };
