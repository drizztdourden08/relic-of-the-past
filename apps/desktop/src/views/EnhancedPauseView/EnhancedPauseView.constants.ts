/* @layer renderer-hud @kind constants */
import { HUD_EDGE_INSET, VITALS_RESERVE } from '@rotp/hud';
import { SDL_AXIS } from '@rotp/game-data';
import type { GearLadderKind, PauseSection, HeroPose, OutfitId } from '@rotp/game-data';
import type { SdlPosition } from '@rotp/input-mapping';
import type { GearSection } from '../../compounds/PauseGearScreen';
import type { PauseHintId } from '../PauseMenuView';
import type { BrowsingView } from './EnhancedPauseView.type';
import type { PauseHeroPlace } from './sub-components/PauseHeroLayer';

const MENU_INSET = HUD_EDGE_INSET;

const TABS_X = VITALS_RESERVE.x + VITALS_RESERVE.w + HUD_EDGE_INSET;
const TABS_Y = 46;
const SCREEN_Y = 56;
const CLUSTER_INSET = 8;
const CLUSTER_TOP = 8;

const HINT_COLUMNS = 16;
const REFUSE_MS = 1600;

const SECTION_OF: Record<GearLadderKind, GearSection> = {
  sword: 'sword', shield: 'shield', mail: 'mail', bow: 'bow',
};

const PASSIVE_RECORDS: readonly (readonly string[])[] = [
  ['item-028', 'item-029'], ['item-076'], ['item-031'], ['item-032'],
];

const ARMOUR_OUTFITS: readonly [OutfitId, ...OutfitId[]] = ['green', 'blue', 'red'];
const MAX_GLOVES = 2;

const STICK_OF_AXIS: Record<number, SdlPosition> = {
  [SDL_AXIS.LEFT_X]: 'LEFT_X', [SDL_AXIS.LEFT_Y]: 'LEFT_Y',
  [SDL_AXIS.RIGHT_X]: 'RIGHT_X', [SDL_AXIS.RIGHT_Y]: 'RIGHT_Y',
};

const GEAR_HINTS: Partial<Record<PauseSection, PauseHintId>> = {
  sword: 'assignBlade',
  passive: 'assignAction',
};

const DUNGEON_RECORDS: readonly string[] = ['item-052', 'item-038', 'item-051'];
const NO_PALACE = 0xff;
const TOP_BIT = 0x8000;

const FIRST_CELL: BrowsingView = { screen: 'items', section: 'items', cursor: 0, canConfirm: false, assigning: false };

const GAME_FPS = 60;

const PICKED_SPRITE_SIZE = 32;

const NAME_COLUMNS = 8;
const TIER_NAME_RECORDS: Record<string, string> = { 'item-012-2': 'item-060' };
const TRAILING_NOTE = /\s*[(\uff08][^)\uff09]*[)\uff09]\s*$/;

const PAUSE_HERO_PLACE: PauseHeroPlace = 'centre';

const AT_REST: HeroPose = { action: 0x00, frame: 0, facing: 1, offsetX: 0, offsetY: 0 };

export {
  ARMOUR_OUTFITS, AT_REST, CLUSTER_INSET, CLUSTER_TOP, DUNGEON_RECORDS, FIRST_CELL, GAME_FPS, GEAR_HINTS, HINT_COLUMNS,
  MAX_GLOVES, MENU_INSET, NAME_COLUMNS, NO_PALACE, PASSIVE_RECORDS, PAUSE_HERO_PLACE, PICKED_SPRITE_SIZE, REFUSE_MS, SCREEN_Y, SECTION_OF,
  STICK_OF_AXIS, TABS_X, TABS_Y, TIER_NAME_RECORDS, TOP_BIT, TRAILING_NOTE,
};
