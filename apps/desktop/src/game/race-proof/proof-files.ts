/* @layer renderer-lib @kind logic */
import { activeRace } from '../race/active-race';
import { PROOF_MARK_FILE } from './race-proof.constants';

const proofFiles = (): Record<string, Uint8Array> => (activeRace() === undefined ? {} : { [PROOF_MARK_FILE]: new Uint8Array(1) });

export { proofFiles };
