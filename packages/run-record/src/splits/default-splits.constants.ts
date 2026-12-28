/* @layer shared-run @kind constants */
import type { SplitDef } from '../record/run-record.type';
import { EVENT_PREFIX, FINISH_EVENT } from './split.constants';

const PRIZE_BASE = 19;

const TOWER_BOSS = 4;

const LAST_TOWER_BOSS = 13;

const prize = (id: string, palace: number): SplitDef => ({ id, name: null, event: `${EVENT_PREFIX}${PRIZE_BASE + palace}` });

const DEFAULT_SPLITS: readonly SplitDef[] = [
  { id: 'escape', name: null, event: 'escape' },
  prize('eastern-palace', 2),
  prize('desert-palace', 3),
  prize('tower-of-hera', 10),
  { id: 'master-sword', name: null, event: 'master-sword' },
  { id: 'agahnim', name: null, event: `${EVENT_PREFIX}${TOWER_BOSS}` },
  prize('palace-of-darkness', 6),
  prize('swamp-palace', 5),
  prize('skull-woods', 8),
  prize('thieves-town', 11),
  prize('ice-palace', 9),
  prize('misery-mire', 7),
  prize('turtle-rock', 12),
  { id: 'agahnim-again', name: null, event: `${EVENT_PREFIX}${LAST_TOWER_BOSS}` },
  { id: FINISH_EVENT, name: null, event: FINISH_EVENT },
];

const DEFAULT_LIST_ID = 'default';

export { DEFAULT_LIST_ID, DEFAULT_SPLITS };
