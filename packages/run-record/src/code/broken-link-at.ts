/* @layer shared-run @kind logic */
import type { RunRecord } from '../record/run-record.type';
import { chainLink } from './chain-link';
import { setupLink } from './setup-link';

const brokenLinkAt = (run: RunRecord): number | null => {
  let previous = setupLink(run.setup);
  for (const [index, entry] of run.log.entries()) {
    if (chainLink(previous, entry) !== entry.link) return index;
    previous = entry.link;
  }
  return null;
};

export { brokenLinkAt };
