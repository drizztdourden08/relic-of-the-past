/* @layer renderer-components @kind logic */
import { find, getItemByGameId, gameIdLabel } from '@rotp/game-data';
import type { TriggerSourceRow } from '@rotp/game-data';
import { NO_FACTS } from './entry.constants';
import type { TriggerFacts } from './entry.type';

const hex = (value: number): string => `0x${value.toString(16).toUpperCase().padStart(2, '0')}`;

const nameOf = (record: { name?: string }): string => record.name ?? '';

const actorFacts = (row: TriggerSourceRow & { by: 'actor' }): TriggerFacts => {
  const candidates = find('actor', (actor) => actor.gameId.spriteType === row.spriteType);
  const primary = candidates.find((actor) => actor.id === row.actorId) ?? candidates[0];

  return {
    by: 'actor',
    who: primary === undefined ? '' : nameOf(primary),
    where: '',
    native: { kind: 'type', code: hex(row.spriteType) },
    alsoNames: candidates
      .filter((actor) => actor.id !== primary?.id)
      .map(nameOf)
      .filter((name) => name.length > 0),
    citation: row.source,
  };
};

const itemFacts = (row: TriggerSourceRow & { by: 'item' }): TriggerFacts => {
  const record = getItemByGameId({ receiveItemId: row.itemId });
  return {
    ...NO_FACTS,
    by: 'item',
    who: record === undefined ? '' : nameOf(record),
    native: { kind: 'pickup', code: hex(row.itemId) },
    citation: row.source,
  };
};

const recordlessFacts = (row: TriggerSourceRow): TriggerFacts => {
  if (row.by === 'follower') {
    return {
      ...NO_FACTS,
      by: 'follower',
      native: { kind: 'companion', code: hex(row.followerId) },
      citation: row.source,
    };
  }
  if (row.by === 'engine') {
    return { ...NO_FACTS, by: 'engine', native: { kind: 'code', code: row.site }, citation: row.source };
  }
  return {
    ...NO_FACTS,
    by: 'cursor-frame',
    citation: row.source,
  };
};

const placeFacts = (row: TriggerSourceRow): TriggerFacts => {
  if (row.by === 'place') {
    return {
      ...NO_FACTS,
      by: 'place',
      where: gameIdLabel({ kind: 'overworld', screen: row.areaId }),
      native: { kind: 'area', code: hex(row.areaId) },
      citation: row.source,
    };
  }
  if (row.by !== 'room') return recordlessFacts(row);
  return {
    ...NO_FACTS,
    by: 'room',
    where: gameIdLabel({ kind: 'room', room: row.roomId }),
    native: { kind: 'room', code: hex(row.roomId) },
    citation: row.source,
  };
};

const triggerFactsOf = (row: TriggerSourceRow | null): TriggerFacts => {
  if (row === null) return NO_FACTS;
  if (row.by === 'actor') return actorFacts(row);
  if (row.by === 'item') return itemFacts(row);
  return placeFacts(row);
};

export { triggerFactsOf };
