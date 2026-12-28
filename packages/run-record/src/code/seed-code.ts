/* @layer shared-run @kind logic */
import type { RunSetup } from '../record/run-record.type';
import { canonicalJson } from './canonical-json';
import { sha256Hex } from './sha256-hex';
import { shortCode } from './short-code';

const seedCode = (setup: Pick<RunSetup, 'seed' | 'options'>): string | null => {
  const { seed, options } = setup;
  if (seed === null) return null;
  return shortCode(sha256Hex(canonicalJson({ seed, options })));
};

export { seedCode };
