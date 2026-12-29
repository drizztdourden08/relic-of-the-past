/* @layer package @kind logic */
import type { HideEvent, PlayerEventKind, TableEventKind } from '../game/hide-game.type';
import { isFields, isText, isTime, oneOf } from './guards';
import { PLAYER_EVENTS, TABLE_EVENTS } from './read-note.constants';

const readEvent = (value: unknown): HideEvent | null => {
  if (!isFields(value) || !isTime(value.at)) return null;
  const { at } = value;
  const tableEvent = oneOf<TableEventKind>(value.kind, TABLE_EVENTS);
  if (tableEvent !== null) return { kind: tableEvent, at };
  const playerEvent = oneOf<PlayerEventKind>(value.kind, PLAYER_EVENTS);
  return playerEvent !== null && isText(value.player) ? { kind: playerEvent, at, player: value.player } : null;
};

export { readEvent };
