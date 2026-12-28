/* @layer shared-run @kind logic */
import type { RunSetup } from '../record/run-record.type';
import { canonicalJson } from './canonical-json';
import { sha256Hex } from './sha256-hex';

const setupLink = (setup: RunSetup): string => sha256Hex(canonicalJson(setup));

export { setupLink };
