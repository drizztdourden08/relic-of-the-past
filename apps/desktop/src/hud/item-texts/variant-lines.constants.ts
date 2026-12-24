/* @layer renderer-hud @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { HudItemLines, HudItemVariantTable } from './hud-item-texts.type';

const USE = msg('hud-items:rule.use');
const DRINK = msg('hud-items:rule.drink');
const RELEASE = msg('hud-items:rule.release');

const SILVER_BOW: HudItemLines = { name: msg('views-cheats:item.silver-bow'), rule: USE, text: msg('hud-items:silver-bow.text') };
const EMPTY_BOTTLE: HudItemLines = {
  name: msg('game-labels:sprite.name.hud-bottle'), rule: msg('hud-items:rule.fill'), text: msg('hud-items:bottle.text'),
};

const VARIANT_LINES: HudItemVariantTable = {
  bow: { 3: SILVER_BOW, 4: SILVER_BOW },
  boomerang: {
    2: { name: msg('views-cheats:item.boomerang-red'), rule: USE, text: msg('hud-items:red-boomerang.text') },
  },
  flute: {
    3: { name: msg('views-cheats:item.flute'), rule: USE, text: msg('hud-items:flute-active.text') },
  },
  gloves: {
    2: { name: msg('views-cheats:item.titans-mitt'), rule: msg('hud-items:rule.always'), text: msg('hud-items:glove-2.text') },
  },
  bottle: {
    1: EMPTY_BOTTLE,
    2: EMPTY_BOTTLE,
    3: { name: msg('views-cheats:bottle.contents.red-potion'), rule: DRINK, text: msg('hud-items:red-potion.text') },
    4: { name: msg('views-cheats:bottle.contents.green-potion'), rule: DRINK, text: msg('hud-items:green-potion.text') },
    5: { name: msg('views-cheats:bottle.contents.blue-potion'), rule: DRINK, text: msg('hud-items:blue-potion.text') },
    6: { name: msg('views-cheats:bottle.contents.fairy'), rule: RELEASE, text: msg('hud-items:fairy.text') },
    7: { name: msg('views-cheats:bottle.contents.bee'), rule: RELEASE, text: msg('hud-items:bee.text') },
    8: { name: msg('views-cheats:bottle.contents.good-bee'), rule: RELEASE, text: msg('hud-items:good-bee.text') },
  },
};

export { VARIANT_LINES };
