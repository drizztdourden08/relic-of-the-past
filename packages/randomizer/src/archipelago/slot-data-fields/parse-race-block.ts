/* @layer shared-game @kind logic */
import { isRecord } from './is-record';
import type { RacePlayerBlock } from '../slot-data.type';

const parseRaceBlock = (raw: unknown): RacePlayerBlock | undefined => {
  if (!isRecord(raw)) return undefined;
  const { form, text } = raw;
  if (typeof text !== 'string' || (form !== 'own-copy' && form !== 'shared')) return undefined;
  return { form, text };
};

export { parseRaceBlock };
