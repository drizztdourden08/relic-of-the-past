/* @layer renderer-components @kind logic */
import { getItem, spriteFilename } from '@rotp/game-data';
import type { ModernSlot } from '@rotp/game-data';
import type { HudControllerKind } from '@rotp/hud';
import type { MenuGame } from '@app/hud/menu-data';
import { freeTriggers, lacksStickPress, secondStick } from '@app/input/menu-presses';
import { INITIAL_GAME_UI_STATE } from '@app/stores/game-ui-store/game-ui-store.constants';
import { DUNGEON_RECORDS } from '@app/views/EnhancedPauseView/EnhancedPauseView.constants';
import type { EditorPreview } from '../preview';
import { padCore } from '../sample-pads';
import { sampleSlotAssignments } from '../sample-state';
import {
  EVERYTHING_WORN, NOTHING_WORN, QUEST_AHEAD, QUEST_UNDER_WAY, SAMPLE_ACQUIRED, SAMPLE_ACTIVE_ITEM, SAMPLE_FILE,
  SAMPLE_PALACE, SAMPLE_PLAY_MINUTES, SIDE_POSITIONS, TOP_GLOVES, TOP_SHIELD,
} from './menu-preview.constants';

const dungeonItemsOf = (owned: boolean): MenuGame['dungeonItems'] =>
  DUNGEON_RECORDS.map((id) => ({ sprite: spriteFilename(getItem(id).spriteId) ?? '', owned }));

const pressesOn = (kind: HudControllerKind, slots: readonly ModernSlot[]): Pick<MenuGame, 'freeTriggers' | 'holdsForSecond'> => {
  const core = padCore(kind, null);
  if (!core) return { freeTriggers: [], holdsForSecond: false };
  const use = { bindings: { core, slots: [...slots] }, scheme: { assignments: {} }, others: [] };
  return { freeTriggers: freeTriggers(use, kind), holdsForSecond: lacksStickPress(use, kind) };
};

const sampleMenuGame = (
  { sample, mail }: Pick<EditorPreview, 'mail' | 'sample'>, slots: readonly ModernSlot[], kind: HudControllerKind,
): MenuGame => {
  const { counters, items, bottles, swordTier, isEmptyHanded } = sample;
  const worn = isEmptyHanded ? NOTHING_WORN : EVERYTHING_WORN;
  const { hud, inventory } = INITIAL_GAME_UI_STATE;
  return {
    hud: { ...hud, ...counters, rupeeTarget: counters.rupees },
    inventory: { ...inventory, items: [...items], bottles: [...bottles] },
    equipment: { ...worn, sword: swordTier, armor: mail },
    dungeonProgress: isEmptyHanded ? QUEST_AHEAD : QUEST_UNDER_WAY,
    fourSword: INITIAL_GAME_UI_STATE.fourSword,
    palaceIndex: SAMPLE_PALACE,
    fileNumber: SAMPLE_FILE,
    activeItem: isEmptyHanded ? 0 : SAMPLE_ACTIVE_ITEM,
    ownedMax: {
      sword: swordTier, shield: isEmptyHanded ? 0 : TOP_SHIELD, mail, bow: items[0] ?? 0,
      gloves: isEmptyHanded ? 0 : TOP_GLOVES, boomerang: items[1] ?? 0,
    },
    assignments: sampleSlotAssignments(slots, isEmptyHanded),
    slots,
    sideSlots: slots.filter(({ position }) => position && SIDE_POSITIONS.includes(position)).map(({ index }) => index),
    ...pressesOn(kind, slots),
    secondStick: secondStick(kind),
    dungeonItems: dungeonItemsOf(!isEmptyHanded),
    prizesShuffled: false,
    isTrueQuarter: false,
    playMinutes: SAMPLE_PLAY_MINUTES,
    mushroomHeld: !isEmptyHanded,
    byTouch: false,
    acquired: isEmptyHanded ? [] : SAMPLE_ACQUIRED,
  };
};

export { sampleMenuGame };
