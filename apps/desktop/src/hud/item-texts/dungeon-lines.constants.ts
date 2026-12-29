/* @layer renderer-hud @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { HudItemLineTable } from './hud-item-texts.type';

const LIGHT = msg('game-labels:group.lightWorld');
const DARK = msg('game-labels:group.darkWorld');
const DARK_MOUNTAIN = msg('record-places:location-004.name');

const DUNGEON_LINES: HudItemLineTable = {
  'dungeon-1': { name: msg('record-places:dungeon-001.name'), rule: LIGHT, place: msg('record-places:location-002.name') },
  'dungeon-2': { name: msg('record-places:dungeon-002.name'), rule: LIGHT, place: msg('record-places:location-015.name') },
  'dungeon-3': { name: msg('record-places:dungeon-003.name'), rule: LIGHT, place: msg('record-places:location-012.name') },
  'dungeon-4': { name: msg('record-places:dungeon-004.name'), rule: LIGHT, place: msg('record-places:location-010.name') },
  'dungeon-5': { name: msg('record-places:dungeon-005.name'), rule: LIGHT, place: msg('record-places:location-009.name') },
  'dungeon-6': { name: msg('record-places:dungeon-006.name'), rule: DARK, place: msg('record-places:location-005.name') },
  'dungeon-7': { name: msg('record-places:dungeon-007.name'), rule: DARK, place: msg('record-places:location-008.name') },
  'dungeon-8': { name: msg('record-places:dungeon-008.name'), rule: DARK, text: msg('hud-items:dungeon.forest') },
  'dungeon-9': { name: msg('record-places:dungeon-009.name'), rule: DARK, place: msg('record-places:location-031.name') },
  'dungeon-10': { name: msg('record-places:dungeon-010.name'), rule: DARK, place: msg('record-places:location-006.name') },
  'dungeon-11': { name: msg('record-places:dungeon-011.name'), rule: DARK, place: msg('record-places:location-026.name') },
  'dungeon-12': { name: msg('record-places:dungeon-012.name'), rule: DARK, place: DARK_MOUNTAIN },
  'dungeon-13': { name: msg('record-places:dungeon-013.name'), rule: DARK, place: DARK_MOUNTAIN },
  'dungeon-14': { name: msg('record-places:dungeon-014.name'), rule: DARK, place: msg('record-places:location-022.name') },
};

export { DUNGEON_LINES };
