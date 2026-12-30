/* @layer renderer-app @kind constants */
import type { ArenaName } from './arena-names.type';

const CHECK_ARENAS: Readonly<Record<string, ArenaName>> = {
  'check-363': { arena: 'eastern-palace', form: 'beaten' },
  'check-373': { arena: 'desert-palace', form: 'beaten' },
  'check-383': { arena: 'tower-of-hera', form: 'beaten' },
  'check-403': { arena: 'palace-of-darkness', form: 'beaten' },
  'check-413': { arena: 'swamp-palace', form: 'beaten' },
  'check-423': { arena: 'skull-woods', form: 'beaten' },
  'check-433': { arena: 'thieves-town', form: 'beaten' },
  'check-443': { arena: 'ice-palace', form: 'beaten' },
  'check-453': { arena: 'misery-mire', form: 'beaten' },
  'check-463': { arena: 'turtle-rock', form: 'beaten' },
  'check-487': { arena: 'tower-first', form: 'beaten' },
  'check-488': { arena: 'tower-second', form: 'beaten' },
  'check-489': { arena: 'tower-third', form: 'beaten' },
  'check-659': { arena: 'palace-arrghus', form: 'pedestal' },
  'check-660': { arena: 'palace-helmasaur', form: 'pedestal' },
  'check-661': { arena: 'palace-mothula', form: 'pedestal' },
  'check-662': { arena: 'palace-blind', form: 'pedestal' },
};

const PLACE_ARENAS: Readonly<Record<string, ArenaName>> = {
  'region-188': { arena: 'thieves-town', form: 'place' },
  'region-196': { arena: 'skull-woods', form: 'place' },
  'region-202': { arena: 'ice-palace', form: 'place' },
  'region-207': { arena: 'misery-mire', form: 'place' },
  'region-219': { arena: 'turtle-rock', form: 'place' },
  'region-238': { arena: 'tower-third', form: 'place' },
};

const SCREEN_ARENAS: Readonly<Record<string, ArenaName>> = {
  'screen-101': { arena: 'tower-of-hera', form: 'room' },
  'screen-113': { arena: 'desert-palace', form: 'room' },
  'screen-151': { arena: 'eastern-palace', form: 'room' },
  'screen-319': { arena: 'swamp-palace', form: 'room' },
  'screen-342': { arena: 'skull-woods', form: 'room' },
  'screen-365': { arena: 'tower-third', form: 'room' },
  'screen-373': { arena: 'palace-of-darkness', form: 'room' },
  'screen-399': { arena: 'misery-mire', form: 'room' },
  'screen-416': { arena: 'turtle-rock', form: 'room' },
  'screen-420': { arena: 'thieves-town', form: 'room' },
  'screen-450': { arena: 'ice-palace', form: 'room' },
  'screen-498': { arena: 'palace-arrghus', form: 'place' },
  'screen-501': { arena: 'palace-blind', form: 'place' },
  'screen-503': { arena: 'palace-mothula', form: 'place' },
  'screen-505': { arena: 'palace-helmasaur', form: 'place' },
};

export { CHECK_ARENAS, PLACE_ARENAS, SCREEN_ARENAS };
