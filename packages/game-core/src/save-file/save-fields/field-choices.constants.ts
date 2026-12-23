/* @layer bridge-wasm @kind constants */
import { fieldKey } from './field-key';
import type { SaveFieldChoice } from './save-field.type';

const NONE: SaveFieldChoice = { value: 0, nameKey: fieldKey('views-cheats:tier.none') };
const SWORD_AT_SMITHS = 0xff;
const DARK_WORLD_VALUE = 0x40;

const OWNED: readonly SaveFieldChoice[] = [NONE, { value: 1, nameKey: fieldKey('save-fields:choice.owned') }];

const BOW_TIERS: readonly SaveFieldChoice[] = [
  NONE,
  { value: 1, nameKey: fieldKey('views-cheats:item.bow') },
  { value: 2, nameKey: fieldKey('views-cheats:item.bow-arrows') },
  { value: 3, nameKey: fieldKey('views-cheats:item.silver-bow') },
  { value: 4, nameKey: fieldKey('views-cheats:item.silver-bow-arrows') },
];

const BOOMERANG_TIERS: readonly SaveFieldChoice[] = [
  NONE,
  { value: 1, nameKey: fieldKey('views-cheats:item.boomerang-blue') },
  { value: 2, nameKey: fieldKey('views-cheats:item.boomerang-red') },
];

const MUSHROOM_TIERS: readonly SaveFieldChoice[] = [
  NONE,
  { value: 1, nameKey: fieldKey('views-cheats:item.mushroom') },
  { value: 2, nameKey: fieldKey('views-cheats:item.magic-powder') },
];

const FLUTE_TIERS: readonly SaveFieldChoice[] = [
  NONE,
  { value: 1, nameKey: fieldKey('views-cheats:item.shovel') },
  { value: 2, nameKey: fieldKey('views-cheats:item.flute') },
  { value: 3, nameKey: fieldKey('views-cheats:item.flute-active') },
];

const MIRROR_TIERS: readonly SaveFieldChoice[] = [
  NONE,
  { value: 1, nameKey: fieldKey('views-cheats:item.magic-scroll') },
  { value: 2, nameKey: fieldKey('views-cheats:item.mirror') },
];

const GLOVE_TIERS: readonly SaveFieldChoice[] = [
  NONE,
  { value: 1, nameKey: fieldKey('views-cheats:item.power-glove') },
  { value: 2, nameKey: fieldKey('views-cheats:item.titans-mitt') },
];

const SWORD_TIERS: readonly SaveFieldChoice[] = [
  NONE,
  { value: 1, nameKey: fieldKey('views-cheats:item.sword-fighter') },
  { value: 2, nameKey: fieldKey('views-cheats:item.sword-master') },
  { value: 3, nameKey: fieldKey('views-cheats:item.sword-tempered') },
  { value: 4, nameKey: fieldKey('views-cheats:item.sword-golden') },
  { value: SWORD_AT_SMITHS, nameKey: fieldKey('save-fields:choice.sword-at-smiths') },
];

const SHIELD_TIERS: readonly SaveFieldChoice[] = [
  NONE,
  { value: 1, nameKey: fieldKey('views-cheats:item.shield-fighter') },
  { value: 2, nameKey: fieldKey('views-cheats:item.shield-fire') },
  { value: 3, nameKey: fieldKey('views-cheats:item.shield-mirror') },
];

const ARMOR_TIERS: readonly SaveFieldChoice[] = [
  { value: 0, nameKey: fieldKey('views-cheats:item.mail-green') },
  { value: 1, nameKey: fieldKey('views-cheats:item.mail-blue') },
  { value: 2, nameKey: fieldKey('views-cheats:item.mail-red') },
];

const BOTTLE_CONTENTS: readonly SaveFieldChoice[] = [
  { value: 0, nameKey: fieldKey('views-cheats:bottle.contents.none') },
  { value: 2, nameKey: fieldKey('views-cheats:bottle.contents.empty') },
  { value: 3, nameKey: fieldKey('views-cheats:bottle.contents.red-potion') },
  { value: 4, nameKey: fieldKey('views-cheats:bottle.contents.green-potion') },
  { value: 5, nameKey: fieldKey('views-cheats:bottle.contents.blue-potion') },
  { value: 6, nameKey: fieldKey('views-cheats:bottle.contents.fairy') },
  { value: 7, nameKey: fieldKey('views-cheats:bottle.contents.bee') },
  { value: 8, nameKey: fieldKey('views-cheats:bottle.contents.good-bee') },
];

const MAGIC_USE: readonly SaveFieldChoice[] = [
  { value: 0, nameKey: fieldKey('save-fields:choice.magic-normal') },
  { value: 1, nameKey: fieldKey('views-cheats:magic.half') },
  { value: 2, nameKey: fieldKey('views-cheats:magic.quarter') },
];

const STORY_STEPS: readonly SaveFieldChoice[] = [
  { value: 0, nameKey: fieldKey('save-fields:choice.story.start') },
  { value: 1, nameKey: fieldKey('save-fields:choice.story.uncle') },
  { value: 2, nameKey: fieldKey('save-fields:choice.story.zelda') },
  { value: 3, nameKey: fieldKey('save-fields:choice.story.agahnim') },
];

const WORLDS: readonly SaveFieldChoice[] = [
  { value: 0, nameKey: fieldKey('game-labels:group.lightWorld') },
  { value: DARK_WORLD_VALUE, nameKey: fieldKey('game-labels:group.darkWorld') },
];

const FOLLOWERS: readonly SaveFieldChoice[] = [
  NONE,
  { value: 1, nameKey: fieldKey('game-states:follower.princess') },
  { value: 2, nameKey: fieldKey('save-studio-world:follower.old-man-waiting') },
  { value: 3, nameKey: fieldKey('save-studio-world:follower.old-man-unused') },
  { value: 4, nameKey: fieldKey('game-states:follower.oldMan') },
  { value: 5, nameKey: fieldKey('game-states:follower.uncle') },
  { value: 6, nameKey: fieldKey('game-states:follower.crystalMaiden') },
  { value: 7, nameKey: fieldKey('game-states:follower.frog') },
  { value: 8, nameKey: fieldKey('save-studio-world:follower.smith') },
  { value: 9, nameKey: fieldKey('game-states:follower.locksmith') },
  { value: 10, nameKey: fieldKey('game-states:follower.kiki') },
  { value: 11, nameKey: fieldKey('save-studio-world:follower.unused') },
  { value: 12, nameKey: fieldKey('game-states:follower.purpleChest') },
  { value: 13, nameKey: fieldKey('game-states:follower.superBomb') },
  { value: 14, nameKey: fieldKey('save-studio-world:follower.telepathy') },
];

const START_POINTS: readonly SaveFieldChoice[] = [
  { value: 0, nameKey: fieldKey('save-studio-world:start.house') },
  { value: 1, nameKey: fieldKey('save-studio-world:start.sanctuary') },
  { value: 2, nameKey: fieldKey('save-studio-world:start.cell') },
  { value: 3, nameKey: fieldKey('save-studio-world:start.passage') },
  { value: 4, nameKey: fieldKey('save-studio-world:start.throne') },
  { value: 5, nameKey: fieldKey('save-studio-world:start.old-man') },
];

const MAP_ICON_STEPS: readonly SaveFieldChoice[] = [
  { value: 0, nameKey: fieldKey('save-studio-world:icons.castle') },
  { value: 1, nameKey: fieldKey('save-studio-world:icons.elder') },
  { value: 2, nameKey: fieldKey('save-studio-world:icons.sahasrahla') },
  { value: 3, nameKey: fieldKey('save-studio-world:icons.pendants') },
  { value: 4, nameKey: fieldKey('save-studio-world:icons.sword') },
  { value: 5, nameKey: fieldKey('save-studio-world:icons.tower') },
  { value: 6, nameKey: fieldKey('save-studio-world:icons.dark-palace') },
  { value: 7, nameKey: fieldKey('save-studio-world:icons.crystals') },
  { value: 8, nameKey: fieldKey('save-studio-world:icons.ganon') },
];

export {
  ARMOR_TIERS, BOOMERANG_TIERS, BOTTLE_CONTENTS, BOW_TIERS, FLUTE_TIERS, FOLLOWERS, GLOVE_TIERS, MAGIC_USE, MAP_ICON_STEPS, MIRROR_TIERS, MUSHROOM_TIERS,
  OWNED, SHIELD_TIERS, START_POINTS, STORY_STEPS, SWORD_TIERS, WORLDS,
};
