/* @layer renderer-widgets @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Message } from '@drizztdourden08/brock-core/i18n';
import { CheatSlot } from '@app/game';
import type { HintKind, ProgressKind } from '@app/compounds/InventoryEditor';
import type { ControlHint } from '../ControlHint.type';

const RAW_VALUE_LABELS: Record<number, Record<number, Message>> = {
  0: {
    1: msg('views-cheats:item.bow'), 2: msg('views-cheats:item.bow-arrows'),
    3: msg('views-cheats:item.silver-bow'), 4: msg('views-cheats:item.silver-bow-arrows'),
  },
  12: { 3: msg('views-cheats:item.flute-active') },
  19: { 1: msg('views-cheats:item.magic-scroll') },
  [CheatSlot.Armor]: { 0: msg('views-cheats:item.mail-green') },
  [CheatSlot.Shield]: { 1: msg('views-cheats:item.shield-fighter'), 2: msg('views-cheats:item.shield-fire') },
};

const BOW_RUNG_VALUES = [1, 3];
const BOW_TOP_VALUE = 4;
const MIRROR_SLOT_INDEX = 19;

const NOT_IN_DUNGEON = 0xff;

const PROGRESS_SLOT: Record<ProgressKind, number> = {
  pendants: CheatSlot.Pendants,
  crystals: CheatSlot.Crystals,
  heartPieces: CheatSlot.HeartPieces,
};

const CHEAT_SOURCE = 'cheat';

const PICK_ROW: ControlHint = { glyph: 'mouse-right', label: msg('views-cheats:hint.items.pick') };
const GIVE_HINT: readonly ControlHint[] = [{ glyph: 'mouse-left', label: msg('views-cheats:hint.items.give') }, PICK_ROW];
const TIERS_HINT: readonly ControlHint[] = [{ glyph: 'mouse-left', label: msg('views-cheats:hint.items.tiers') }, PICK_ROW];
const TOGGLE_HINT: readonly ControlHint[] = [{ glyph: 'mouse-left', label: msg('views-cheats:hint.items.toggle') }];

const SLOT_HINTS: Record<HintKind, readonly ControlHint[]> = { give: GIVE_HINT, tiers: TIERS_HINT, toggle: TOGGLE_HINT };

export {
  BOW_RUNG_VALUES, BOW_TOP_VALUE, CHEAT_SOURCE, MIRROR_SLOT_INDEX, NOT_IN_DUNGEON, PROGRESS_SLOT, RAW_VALUE_LABELS, SLOT_HINTS,
};
