/* @layer package @kind constants */
import type { PlayerEventKind, TableEventKind } from '../game/hide-game.type';
import type { Warmth } from '../picture/picture.type';
import type { AskKind } from '../table/hide-table.type';

const TABLE_EVENTS: readonly TableEventKind[] = ['time', 'start', 'hidden', 'next', 'stop'];
const PLAYER_EVENTS: readonly PlayerEventKind[] = ['found', 'join', 'leave', 'lost', 'back'];
const ASKS: readonly AskKind[] = ['join', 'leave', 'start', 'hidden', 'ready', 'stop', 'found'];
const WARMTHS: readonly Warmth[] = ['warmer', 'colder', 'same'];
const WORLDS = ['light', 'dark'] as const;

export { ASKS, PLAYER_EVENTS, TABLE_EVENTS, WARMTHS, WORLDS };
