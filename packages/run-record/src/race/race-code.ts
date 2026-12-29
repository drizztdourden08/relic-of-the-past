/* @layer shared-run @kind logic */
import { sha256Hex } from '../code/sha256-hex';
import { shortCode } from '../code/short-code';
import type { RaceSetup } from './race-setup.type';
import { raceText } from './race-text';

const raceCode = (setup: RaceSetup): string => shortCode(sha256Hex(raceText(setup)));

export { raceCode };
