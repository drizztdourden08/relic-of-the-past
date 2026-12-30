/* @layer renderer-hud @kind logic */
import { hudSideScope } from '@rotp/hud';
import type { HudMenuData } from '@rotp/hud';
import { flag } from './flag';
import { gearTiersOf } from './gear-tiers-of';
import { heldBits } from './held-bits';
import {
  CRYSTAL_DUNGEONS, HEART, HEARTS_MAX, HEART_PIECES_MAX, MINUTES_PER_HOUR, NO_PALACE, PENDANTS, SWORD_PARTS,
} from './menu-data.constants';
import { ACTION_ROLE, CANCEL_ROLE } from './menu-roles.constants';
import { slotOf } from './slot-of';
import type { MenuGame, MenuSource } from './menu-data.type';

const fightNumbers = (game: MenuGame): HudMenuData['numbers'] => ({
  attack: gearTiersOf('sword', game).worn,
  defence: gearTiersOf('shield', game).worn + gearTiersOf('mail', game).worn,
});

const questNumbers = ({ dungeonProgress, equipment, hud }: MenuGame): HudMenuData['numbers'] => {
  const pendants = heldBits(dungeonProgress.pendants, PENDANTS.length);
  const crystals = heldBits(dungeonProgress.crystals, CRYSTAL_DUNGEONS.length);
  return {
    pendants, pendants_max: PENDANTS.length,
    crystals, crystals_max: CRYSTAL_DUNGEONS.length,
    dungeons_done: pendants + crystals, dungeons_max: PENDANTS.length + CRYSTAL_DUNGEONS.length,
    heart_pieces: equipment.heartPieces, heart_pieces_max: HEART_PIECES_MAX,
    hearts_owned: Math.floor(hud.healthCapacity / HEART), hearts_max: HEARTS_MAX,
  };
};

const menuNumbers = ({ game, cells }: MenuSource): HudMenuData['numbers'] => ({
  ...questNumbers(game),
  ...fightNumbers(game),
  items_owned: cells.filter(({ owned }) => owned).length,
  items_max: cells.length,
  sword_parts: heldBits(game.fourSword.parts, SWORD_PARTS.length),
  sword_parts_max: SWORD_PARTS.length,
  in_four_sword: flag(game.fourSword.isInside),
  riddle_basket: flag(game.fourSword.basket !== 0),
  in_dungeon: flag(game.palaceIndex !== NO_PALACE),
  play_minutes: game.playMinutes,
  play_hours: Math.floor(game.playMinutes / MINUTES_PER_HOUR),
  play_minutes_rest: game.playMinutes % MINUTES_PER_HOUR,
  file_number: game.fileNumber,
  race_place: game.race?.place ?? 0,
  race_racers: game.race?.racers ?? 0,
  by_touch: flag(game.byTouch),
  second_by_hold: flag(game.holdsForSecond),
  second_stick: game.byTouch ? 0 : game.secondStick,
  trigger_left_free: flag(game.freeTriggers.includes('trigger-left')),
  trigger_right_free: flag(game.freeTriggers.includes('trigger-right')),
  action_slot: slotOf(game, 'roles', ACTION_ROLE),
  cancel_slot: slotOf(game, 'roles', CANCEL_ROLE),
  ...hudSideScope(game.sideSlots),
});

export { menuNumbers };
