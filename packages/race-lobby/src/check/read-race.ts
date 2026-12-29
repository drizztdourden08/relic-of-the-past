/* @layer packages @kind logic */
import type { SharedSetup } from '@drizztdourden08/archipelia-lobby-protocol';
import { parseRaceSetup, raceCode, sha256Hex } from '@rotp/run-record';
import { FACT } from '../block/race-block.constants';
import type { RaceReading } from './check-race.type';
import { factOf } from './fact-of';

const textOf = (data: Uint8Array): string | null => {
  try {
    return new TextDecoder('utf-8', { fatal: true }).decode(data);
  } catch {
    return null;
  }
};

const wholeText = ({ data: sealed }: SharedSetup, data: Uint8Array | null): string | null => {
  if (sealed === undefined || data?.length !== sealed.size) return null;
  const text = textOf(data);
  return text !== null && sha256Hex(text) === sealed.sha256 ? text : null;
};

const readRace = (shared: SharedSetup, data: Uint8Array | null): RaceReading => {
  const text = wholeText(shared, data);
  const reading = text === null ? null : parseRaceSetup(text);
  if (reading?.ok !== true) return { refusal: { reason: 'unreadable' } };
  const { setup: race } = reading;
  return factOf(shared, FACT.race) === raceCode(race) ? { race } : { refusal: { reason: 'rules' } };
};

export { readRace };
