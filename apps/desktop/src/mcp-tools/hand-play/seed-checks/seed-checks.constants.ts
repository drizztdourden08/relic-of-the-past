/* @layer renderer-app @kind constants */
import type { SeedCheck, ShowName, StateOf } from './seed-checks.type';

const SHOW_OPTIONS = [
  { value: 'left', label: 'not opened yet' },
  { value: 'open-now', label: 'not opened, and the logic says Link can reach them now' },
  { value: 'opened', label: 'opened in this save' },
  { value: 'shops', label: 'shop shelves, sold out or not' },
  { value: 'all', label: 'every check of the seed' },
] as const;

const SHOWS: Readonly<Record<ShowName, (check: SeedCheck) => boolean>> = {
  'left': ({ state }) => state !== 'opened',
  'open-now': ({ state }) => state === 'open-now',
  'opened': ({ state }) => state === 'opened',
  'shops': ({ shelf }) => shelf !== undefined,
  'all': () => true,
};

const STATE_OF: StateOf = { completed: 'opened', reachable: 'open-now', blocked: 'closed' };

const EVENT_KIND = 'event';
const NO_SEED = 'this profile plays no seed, so there is no list of its checks: rotp_list_items gives the checks of the screen';
const NO_SAVE = 'the save block could not be read: load a game first';

const WISH_PONDS: readonly string[] = ['wishing', 'cursed'];

export { WISH_PONDS, EVENT_KIND, NO_SAVE, NO_SEED, SHOW_OPTIONS, SHOWS, STATE_OF };
