/* @layer packages @kind constants */
import type { RoomRules } from './room-race.type';

const RACE_MODE_KEY = '_read_race_mode';

const RULES_UNKNOWN: RoomRules = { spoiler: null, release: null, collect: null };

const ROOM_COUNTDOWN_S = 15;

const COUNTDOWN_LINE = /countdown of (\d+)s/;

const GOAL_STATUS = 'goal';

export { COUNTDOWN_LINE, GOAL_STATUS, RACE_MODE_KEY, ROOM_COUNTDOWN_S, RULES_UNKNOWN };
