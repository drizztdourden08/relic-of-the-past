/* @layer renderer-lib @kind constants */
import type { ProofState } from '@rotp/run-proof';

const CORE_GLUE = './wasm/zelda3.js';

const FACTORY_NAME = 'Zelda3';

const PROOF_MARK_FILE = '/race_proof';

const PROOF_SAVE_MS = 60_000;

const MARK_EVERY_MS = 30_000;

const PROOF_WORDS: Readonly<Record<ProofState, string>> = {
  confirmed: 'The run is confirmed',
  slow: 'The run is confirmed, but the game ran slowly',
  different: 'The run is different',
  unchecked: 'The run was not checked',
};

const SETUP_WAIT_MS = 60_000;

export { CORE_GLUE, FACTORY_NAME, MARK_EVERY_MS, PROOF_MARK_FILE, PROOF_SAVE_MS, PROOF_WORDS, SETUP_WAIT_MS };
