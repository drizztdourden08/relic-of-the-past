/* @layer renderer-components @kind constants */
import type { Clue, PlaceKind, ReadySet } from '@rotp/play-modes';
import type { RuleGroup } from '@app/hide-draft';

const READY_SET_ORDER: readonly ReadySet[] = ['quick', 'normal', 'hard'];
const RULE_GROUPS: readonly RuleGroup[] = ['round', 'picture', 'hider', 'world', 'points'];
const CLUE_ORDER: readonly Clue[] = ['world', 'region', 'indoors', 'music', 'warmth'];
const PLACE_ORDER: readonly PlaceKind[] = ['light', 'dark', 'houses', 'dungeons', 'special'];
const REGION_WORLDS = ['light', 'dark'] as const;
const LOBBY_WAYS = ['open', 'join'] as const;
const NAME_LENGTH = 32;
const NO_STEP = '0';

export { CLUE_ORDER, LOBBY_WAYS, NAME_LENGTH, NO_STEP, PLACE_ORDER, READY_SET_ORDER, REGION_WORLDS, RULE_GROUPS };
