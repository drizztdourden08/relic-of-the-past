/* @layer shared-run @kind logic */
import type { RunRecord } from '../record/run-record.type';
import { setupLink } from './setup-link';

const lastLink = (run: RunRecord): string => run.log.at(-1)?.link ?? setupLink(run.setup);

export { lastLink };
