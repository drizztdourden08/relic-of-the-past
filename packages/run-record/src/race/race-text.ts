/* @layer shared-run @kind logic */
import { canonicalJson } from '../code/canonical-json';
import type { RaceSetup } from './race-setup.type';

const raceText = (setup: RaceSetup): string => canonicalJson(setup);

export { raceText };
