/* @layer shared-game @kind barrel */
import './bootstrap';

export {
  PLACEHOLDER_AREA_ID, PLACEHOLDER_LOCATION_ID,
  all, find, findOne, get,
  getActor, getActorByGameId, getArea, getCheck, getCheckByGameId, getConnection,
  getDungeon, getDungeonByGameId, getItem, getItemByGameId, getLocation, getRegion, getScreen,
  getScreenByGameId, getTag,
} from './facade';
export * from './types';
export { EVENT_BIT, LAST_EVENT_BIT } from './records/checks/events/event-bits.constants';
export { PALACE_INDEX_NAMES } from './palace-names';
export { NATIVE_RECEIVE_TABLE_SIZE, asNativeReceiveId, isNativeReceiveId } from './native-receive-id';
export {
  UPGRADE_VIRT_FIRST, UPGRADE_VIRT_LAST, WALLET_VIRT_FIRST, WALLET_VIRT_LAST,
  isGrantableReceiveId, isUpgradeReceiveId, isWalletReceiveId, upgradeFamilyOfReceiveId,
  upgradeItemNameOfReceiveId, upgradeJumpOfReceiveId, upgradeReceiveIdOf, upgradeReceiveIdOfItem,
  upgradeReceiveIdOfName, walletSlotOfReceiveId,
} from './upgrade-receive-id';
export {
  capacityFamilyOfItemName, isCapacityUpgradeItemName, maxUpgradeJumpOf, upgradeItemName, upgradeItemOfName,
} from './capacity-upgrade-item';
export {
  isProgressiveCapacityItemName, progressiveCapacityFamilyOf, progressiveCapacityItemName,
} from './capacity-progressive-item';
export {
  PROGRESSIVE_CAPACITY_VIRT_FIRST, PROGRESSIVE_CAPACITY_VIRT_LAST, isProgressiveCapacityReceiveId,
  progressiveCapacityFamilyOfReceiveId, progressiveCapacityItemNameOfReceiveId, progressiveCapacityReceiveIdOf,
  progressiveCapacityReceiveIdOfName,
} from './capacity-progressive-receive-id';
export type { CapacityUpgradeItem } from './capacity-upgrade-item';
export {
  CAPACITY_FAMILY_IDS, CAPACITY_PROGRESSIVE_NAMES, CAPACITY_UPGRADE_NAMES,
} from './capacity-upgrade-names.constants';
export type { CapacityFamilyId, StepFamilyId } from './capacity-family.type';
export {
  WALLET_SLOT_COUNT, walletJumpOfSlot, walletJumpTableOf, walletSlotOfJump,
} from './wallet-jump-table';
export {
  isProgressiveReceiveId, progressiveReceiveIdOfItem, progressiveReceiveIdOfName,
} from './progressive-receive-id';
export { SWORD_TECHNIQUE_ITEM, SWORD_TECHNIQUE_RECEIVE_ID, swordTechniqueReceiveIdOf } from './sword-technique';
export { fourSwordReceiveIdOfItem, fourSwordReceiveIdOfName, isFourSwordReceiveId } from './four-sword-receive-id';
export {
  isPrizeReceiveId, prizeReceiveIdOfName, vanillaPrizeGrantIdOfName,
} from './prize-receive-id';
export {
  DUNGEON_ITEM_NATIVE_IDS, DUNGEON_ITEM_PALACE_COUNT, DUNGEON_ITEM_VIRT_FIRST, DUNGEON_ITEM_VIRT_LAST,
  dungeonItemKindOfReceiveId, dungeonItemNativeIdOfReceiveId, dungeonItemPalaceOfReceiveId,
  dungeonItemReceiveIdOf, isDungeonItemReceiveId,
} from './dungeon-item-receive-id';
export { BIG_SKELETON_KEY, KEY_RING_OF_DUNGEON, SKELETON_KEY, UNIVERSAL_KEY } from './key-bundles';
export { triforcePieceReceiveIdOfName } from './triforce-piece';
export { TRAP_ITEM_IDS, TRAP_ITEMS, isTrapItem, trapReceiveIdOfRecord } from './traps';
export { dungeonItemReceiveIdOfName, dungeonItemReceiveIdOfRecord } from './dungeon-item-target';
export { registerRecord, replaceRecord, unregisterRecord } from './session-records';
export {
  ALL_TAGS, checkTagKeysOf, connectionTagKeysOf, hasTagKey, isTagKey, registerTag, replaceTagRecord,
  screenTagKeysOf, splitTagKey, tagById, tagByKey, tagIdForKey, tagIdsForKeys, tagKey, tagKeysOf, tagsFor,
  unregisterTag,
} from './tags';
export { TAG_METADATA, TAG_NAMESPACES } from './taxonomy/screen-tags.constants';
export type { ScreenTag } from './taxonomy/screen-tags.type';
export { CONNECTION_TAG_METADATA, CONNECTION_TAG_NAMESPACES } from './taxonomy/connection-tags.constants';
export type { ConnectionTag } from './taxonomy/connection-tags.type';
export { CONTENT_TAG_METADATA, CONTENT_TAG_NAMESPACES } from './taxonomy/check-content-tags.constants';
export type { ContentTag } from './taxonomy/check-content-tags.type';
export { ITEM_CATEGORY_LABELS } from './taxonomy/item-categories';
export {
  ALL_ITEM_GROUPS, ITEM_GROUP_IDS, itemGroupById, membersOf, registerItemGroupRecord, replaceItemGroupRecord,
  unregisterItemGroupRecord,
} from './item-groups';
export {
  ALL_ENUMERATION, enumerationFor, labelOf, registerEnumerationRecord, replaceEnumerationRecord,
} from './enumeration';
export type { InventoryCategory, InventorySlot, InventoryViewMode } from './types/inventory';
export { COMPACT_LAYOUT, INGAME_EQUIPMENT, INGAME_ITEMS_GRID, INGAME_PASSIVES, INVENTORY_LAYOUT } from './inventory-layouts';
export { CATEGORY_LABELS, CATEGORY_ORDER, SPRITE_MANIFEST } from './sprite-manifest/manifest';
export type { SpriteCategory, SpriteManifestEntry } from './sprite-manifest/manifest';
export { cartridgeItemFileOf } from './sprite-manifest/cartridge-item-files';
export { POOL_ICON_FALLBACK, poolIconFileOf } from './sprite-manifest/pool-game-icons';
export { PICTURE_GLYPH_SPRITES, pictureGlyphSpriteByName } from './sprite-manifest/picture-glyph-sprites';
export type { GlyphSpan, PictureGlyphSprite } from './sprite-manifest/picture-glyph-sprites';
export { directionOf, isReachable, toScreenIdOf, toScreenIdOrNone } from './connections/derive';
export { pairLinksScreens } from './connections/pair-join';
export { pendingPartnerId, pendingPartnerScreenId } from './connections/pending-partner';
export { POT_SECRET, potRooms } from './pots';
export type { PotRecord, PotRoom } from './pots';
export { borderFitOf, borderSpots, levelMeetsOf } from './border-fits';
export type { BorderFit, BorderMend, BorderSide, BorderSpot, BorderStretch, MendedStretch } from './border-fits';
export { groundLevelsOf, roomGroundLevelsOf } from './ground-levels';
export type { GroundCell, GroundLevels, RoomGroundCell, RoomGroundLevels } from './ground-levels';
export { addedLampsOf } from './added-lamps';
export { furnitureShadeOf } from './furniture-shade';
export { strangeGroundOf } from './strange-ground';
export type { AddedLamp } from './added-lamps';
export { outdoorDoorsOf } from './outdoor-doors';
export type { DoorKind, DoorWay, OutdoorDoor } from './outdoor-doors';
export { outdoorWindowsOf } from './outdoor-windows';
export type { OutdoorWindow, OutdoorWindowDrawing, WindowGlow, WindowGlowColor, WindowTiles } from './outdoor-windows';
export { roomLightsOf } from './room-lights';
export type { RoomLight, RoomLightDrawing, RoomLightKind, RoomLights, RoomLightWay, RoomPaintedLight, RoomPlace, RoomWall } from './room-lights';
export {
  DUNGEON_MAP_KEYS, MAP_FLOOR_ROOMS, MAP_SCREEN_CELLS, dungeonMapKeyOf, loadDungeonMap, loadInteriorMaps,
  loadWorldMap, mapSignAt, worldMapKeyOf,
} from './maps';
export type {
  DungeonMap, DungeonMapKey, DungeonMapRoom, HiddenKind, InteriorMapRoom, InteriorMaps, MapCell, MapChest,
  MapDoor, MapDoorKind, MapEntrance, MapHidden, MapHole, MapRoom, MapRows, MapRun, MapSide, MapSign, MapStairs, MapWarp, MapWhirlpool,
  OutdoorEntrance, OutdoorMapScreen, RevealRule, SeenKind, WorldMap, WorldMapKey,
} from './maps';
