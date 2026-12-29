/* @layer renderer-lib @kind logic */
import { checkRace } from '@rotp/race-lobby';
import type { RaceCheck } from '@rotp/race-lobby';
import type { CheckSetup } from './race-lobby.type';
import { raceHereOf } from './race-here-of';
import { refusalText } from './refusal-text';

const checkRaceHere = (romFile: string, onChecked?: (check: RaceCheck) => void): CheckSetup => async (setup, data) => {
  const check = checkRace(setup, data, await raceHereOf(romFile));
  onChecked?.(check);
  return check.ok ? null : { message: refusalText(check.refusal) };
};

export { checkRaceHere };
