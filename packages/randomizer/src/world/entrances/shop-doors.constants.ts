/* @layer shared-game @kind constants */
import type { HouseDoor } from './entrances.type';

const SHOP_DOORS: readonly HouseDoor[] = [
  { id: 'kakariko-shop', kind: 'shop', world: 'light', screenId: 'screen-199', way: 'Kakariko Shop', spot: 69, entrance: 0x46, room: 0x11f, area: 0x18 },
  { id: 'lake-hylia-shop', kind: 'shop', world: 'light', screenId: 'screen-214', way: 'Cave Shop (Lake Hylia)', spot: 87, entrance: 0x58, room: 0x112, area: 0x35 },
  { id: 'capacity-upgrade', kind: 'shop', world: 'light', screenId: 'screen-217', way: 'Capacity Upgrade', spot: 92, entrance: 0x5d, room: 0x115, area: 0x35 },
  { id: 'waterfall-of-wishing', kind: 'shop', world: 'light', screenId: 'screen-218', way: 'Waterfall of Wishing', spot: 91, entrance: 0x5c, room: 0x114, area: 0x0f },
  { id: 'dark-death-mountain-shop', kind: 'shop', world: 'dark', screenId: 'screen-453', way: 'Cave Shop (Dark Death Mountain)', spot: 109, entrance: 0x58, room: 0x112, area: 0x45 },
  { id: 'village-of-outcasts-shop', kind: 'shop', world: 'dark', screenId: 'screen-482', way: 'Village of Outcasts Shop', spot: 95, entrance: 0x60, room: 0x10f, area: 0x58 },
  { id: 'dark-lumberjack-shop', kind: 'shop', world: 'dark', screenId: 'screen-475', way: 'Dark World Lumberjack Shop', spot: 86, entrance: 0x60, room: 0x10f, area: 0x42 },
  { id: 'dark-potion-shop', kind: 'shop', world: 'dark', screenId: 'screen-478', way: 'Dark World Potion Shop', spot: 110, entrance: 0x60, room: 0x10f, area: 0x56 },
  { id: 'dark-lake-hylia-shop', kind: 'shop', world: 'dark', screenId: 'screen-483', way: 'Dark Lake Hylia Shop', spot: 115, entrance: 0x60, room: 0x10f, area: 0x75 },
  { id: 'red-shield-shop', kind: 'shop', world: 'dark', screenId: 'screen-476', way: 'Red Shield Shop', spot: 116, entrance: 0x57, room: 0x110, area: 0x5a },
  { id: 'pyramid-fairy', kind: 'shop', world: 'dark', screenId: 'screen-484', way: 'Pyramid Fairy', spot: 98, entrance: 0x63, room: 0x116, area: 0x5b },
];

export { SHOP_DOORS };
