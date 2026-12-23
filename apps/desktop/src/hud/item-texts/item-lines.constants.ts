/* @layer renderer-hud @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { HudItemLineTable } from './hud-item-texts.type';

const USE = msg('hud-items:rule.use');

const ITEM_LINES: HudItemLineTable = {
  bow: { name: msg('views-cheats:item.bow'), rule: USE, text: msg('hud-items:bow.text') },
  boomerang: { name: msg('views-cheats:item.boomerang-blue'), rule: USE, text: msg('hud-items:boomerang.text') },
  hookshot: { name: msg('views-cheats:item.hookshot'), rule: USE, text: msg('hud-items:hookshot.text') },
  bombs: { name: msg('views-cheats:item.bombs'), rule: USE, text: msg('hud-items:bombs.text') },
  mushroom: { name: msg('views-cheats:item.mushroom'), rule: msg('hud-items:rule.bring'), text: msg('hud-items:mushroom.text') },
  'magic-powder': { name: msg('views-cheats:item.magic-powder'), rule: USE, text: msg('hud-items:magic-powder.text') },
  'fire-rod': { name: msg('views-cheats:item.fire-rod'), rule: USE, text: msg('hud-items:fire-rod.text') },
  'ice-rod': { name: msg('views-cheats:item.ice-rod'), rule: USE, text: msg('hud-items:ice-rod.text') },
  bombos: { name: msg('views-cheats:item.bombos'), rule: USE, text: msg('hud-items:bombos.text') },
  ether: { name: msg('views-cheats:item.ether'), rule: USE, text: msg('hud-items:ether.text') },
  quake: { name: msg('views-cheats:item.quake'), rule: USE, text: msg('hud-items:quake.text') },
  lamp: { name: msg('views-cheats:item.lamp'), rule: USE, text: msg('hud-items:lamp.text') },
  hammer: { name: msg('views-cheats:item.hammer'), rule: USE, text: msg('hud-items:hammer.text') },
  shovel: { name: msg('views-cheats:item.shovel'), rule: USE, text: msg('hud-items:shovel.text') },
  flute: { name: msg('views-cheats:item.flute'), rule: USE, text: msg('hud-items:flute.text') },
  'bug-net': { name: msg('views-cheats:item.bug-net'), rule: USE, text: msg('hud-items:bug-net.text') },
  book: { name: msg('views-cheats:item.book'), rule: USE, text: msg('hud-items:book.text') },
  somaria: { name: msg('views-cheats:item.somaria'), rule: msg('hud-items:rule.burst'), text: msg('hud-items:somaria.text') },
  byrna: { name: msg('views-cheats:item.byrna'), rule: msg('hud-items:rule.toggle'), text: msg('hud-items:byrna.text') },
  cape: { name: msg('views-cheats:item.cape'), rule: msg('hud-items:rule.toggle'), text: msg('hud-items:cape.text') },
  mirror: { name: msg('views-cheats:item.mirror'), rule: USE, text: msg('hud-items:mirror.text') },
  bottle: { name: msg('views-cheats:tier.bottle'), rule: msg('hud-items:rule.missing'), text: msg('hud-items:bottle.text') },
};

export { ITEM_LINES };
