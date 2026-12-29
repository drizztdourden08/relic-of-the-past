/* @layer renderer-hud @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { HudItemLineTable } from './hud-item-texts.type';

const QUEST = msg('hud-items:rule.quest');
const DUNGEON = msg('hud-items:rule.dungeon');
const PENDANT = msg('hud-items:pendant.text');
const CRYSTAL = msg('hud-items:crystal.text');

const SWORD_PART = msg('hud-items:sword-part.text');

const QUEST_LINES: HudItemLineTable = {
  'pendant-green': { name: msg('views-cheats:item.pendant-courage'), rule: QUEST, text: PENDANT },
  'pendant-blue': { name: msg('views-cheats:item.pendant-power'), rule: QUEST, text: PENDANT },
  'pendant-red': { name: msg('views-cheats:item.pendant-wisdom'), rule: QUEST, text: PENDANT },
  'crystal-1': { name: msg('views-cheats:items.crystal', { n: 1 }), rule: QUEST, text: CRYSTAL },
  'crystal-2': { name: msg('views-cheats:items.crystal', { n: 2 }), rule: QUEST, text: CRYSTAL },
  'crystal-3': { name: msg('views-cheats:items.crystal', { n: 3 }), rule: QUEST, text: CRYSTAL },
  'crystal-4': { name: msg('views-cheats:items.crystal', { n: 4 }), rule: QUEST, text: CRYSTAL },
  'crystal-5': { name: msg('views-cheats:items.crystal', { n: 5 }), rule: QUEST, text: CRYSTAL },
  'crystal-6': { name: msg('views-cheats:items.crystal', { n: 6 }), rule: QUEST, text: CRYSTAL },
  'crystal-7': { name: msg('views-cheats:items.crystal', { n: 7 }), rule: QUEST, text: CRYSTAL },
  'sword-part-green': { name: msg('record-items:item-180.name'), rule: DUNGEON, text: SWORD_PART },
  'sword-part-red': { name: msg('record-items:item-181.name'), rule: DUNGEON, text: SWORD_PART },
  'sword-part-blue': { name: msg('record-items:item-182.name'), rule: DUNGEON, text: SWORD_PART },
  'sword-part-purple': { name: msg('record-items:item-183.name'), rule: DUNGEON, text: SWORD_PART },
  basket: { name: msg('hud-items:basket.name'), rule: QUEST, text: msg('hud-items:basket.text') },
  map: { name: msg('views-cheats:dungeon.map'), rule: DUNGEON, text: msg('hud-items:map.text') },
  compass: { name: msg('views-cheats:dungeon.compass'), rule: DUNGEON, text: msg('hud-items:compass.text') },
  'big-key': { name: msg('views-cheats:dungeon.big-key'), rule: DUNGEON, text: msg('hud-items:big-key.text') },
  'small-key': { name: msg('record-items:item-037.name'), rule: DUNGEON, text: msg('hud-items:small-key.text') },
};

export { QUEST_LINES };
