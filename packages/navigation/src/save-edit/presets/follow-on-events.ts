/* @layer bridge-wasm @kind logic */
import { all } from '@rotp/game-data';
import type { CheckRecord, Requirement } from '@rotp/game-data';
import { collectMetEvents } from './collect-met-events';
import type { PresetWork } from './preset.type';

const onlyChecks = (req: Requirement): boolean => {
  if ('checkId' in req) return true;
  if ('allOf' in req) return req.allOf.every(onlyChecks);
  return 'anyOf' in req && req.anyOf.every(onlyChecks);
};

const waitsOnChecks = ({ kind, requirements }: CheckRecord): boolean => (
  kind === 'event' && requirements !== undefined && onlyChecks(requirements)
);

/**
 * Marks the events that follow by themselves from what the file now holds: an event that
 * waits on other checks only, all of them done. One that also asks for an item is a choice
 * of the player and stays as it is.
 */
const followOnEvents = (work: PresetWork): void => collectMetEvents(work, all('check').filter(waitsOnChecks));

export { followOnEvents };
