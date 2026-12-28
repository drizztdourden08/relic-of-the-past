/* @layer renderer-hud @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { HudItemLines, HudItemLineTable } from './hud-item-texts.type';

const USE = msg('hud-items:rule.use');
const SPIN = msg('hud-items:rule.spin');
const FRONT = msg('hud-items:rule.front');
const ALWAYS = msg('hud-items:rule.always');

const POWER_GLOVE: HudItemLines = { name: msg('views-cheats:item.power-glove'), rule: ALWAYS, text: msg('hud-items:glove-1.text') };

const GEAR_LINES: HudItemLineTable = {
  'sword-1': { name: msg('views-cheats:item.sword-fighter'), rule: SPIN, text: msg('hud-items:sword-1.text') },
  'sword-2': { name: msg('views-cheats:item.sword-master'), rule: SPIN, text: msg('hud-items:sword-2.text') },
  'sword-3': { name: msg('views-cheats:item.sword-tempered'), rule: SPIN, text: msg('hud-items:sword-3.text') },
  'sword-4': { name: msg('views-cheats:item.sword-golden'), rule: SPIN, text: msg('hud-items:sword-4.text') },
  'shield-1': { name: msg('views-cheats:item.shield-fighter'), rule: FRONT, text: msg('hud-items:shield-1.text') },
  'shield-2': { name: msg('views-cheats:item.shield-fire'), rule: FRONT, text: msg('hud-items:shield-2.text') },
  'shield-3': { name: msg('views-cheats:item.shield-mirror'), rule: FRONT, text: msg('hud-items:shield-3.text') },
  'mail-0': { name: msg('views-cheats:item.mail-green'), rule: ALWAYS, text: msg('hud-items:mail-0.text') },
  'mail-1': { name: msg('views-cheats:item.mail-blue'), rule: ALWAYS, text: msg('hud-items:mail-1.text') },
  'mail-2': { name: msg('views-cheats:item.mail-red'), rule: ALWAYS, text: msg('hud-items:mail-2.text') },
  'bow-0': { name: msg('views-cheats:item.bow'), rule: USE, text: msg('hud-items:bow.text') },
  'bow-1': { name: msg('views-cheats:item.silver-bow'), rule: USE, text: msg('hud-items:silver-bow.text') },
  'boomerang-1': { name: msg('views-cheats:item.boomerang-blue'), rule: USE, text: msg('hud-items:boomerang.text') },
  'boomerang-2': { name: msg('views-cheats:item.boomerang-red'), rule: USE, text: msg('hud-items:red-boomerang.text') },
  gloves: POWER_GLOVE,
  'glove-1': POWER_GLOVE,
  'glove-2': { name: msg('views-cheats:item.titans-mitt'), rule: ALWAYS, text: msg('hud-items:glove-2.text') },
  boots: { name: msg('views-cheats:item.boots'), rule: msg('hud-items:rule.hold'), text: msg('hud-items:boots.text') },
  flippers: { name: msg('views-cheats:item.flippers'), rule: ALWAYS, text: msg('hud-items:flippers.text') },
  'moon-pearl': { name: msg('views-cheats:item.moon-pearl'), rule: ALWAYS, text: msg('hud-items:moon-pearl.text') },
  'half-magic': { name: msg('record-items:item-077.name'), rule: ALWAYS, text: msg('hud-items:half-magic.text') },
};

export { GEAR_LINES };
