/* @layer core-game-hooks @kind native */
/**
 * The two side chambers of the entrance corridor.
 *
 * The cartridge has no side rooms at its first corridor. The app adds one on each side, built
 * from the cartridge's own cells when the supplement is baked, with a chest in each. The rooms
 * themselves are data like every other room of the dungeon; this file holds what their doors and
 * chests need from the engine.
 *
 * The chambers are the corridor's neighbours in the room grid, so their doors are plain side
 * doors. The corridor is narrow and stands in the middle of its room, which puts its own two
 * fifteen cells further in than the engine's side doors. The engine starts a way when the player
 * crosses a page of 256 pixels, which happens nowhere near these doors, and it puts him down
 * at the edge of the next room. So the start is moved in here, and the arrival is the one the
 * doors to a named room use (gba_teleport_arrival.c), which knows where a door stands.
 */
#include "gba_alttp_internal.h"

#include "src/variables.h"

enum { kMapChamber = 0x287,
       kCorridor = 0x288,
       kCompassChamber = 0x289,
       kDoorsStandInBy = 15 * 8,
       kSidewaysDoor = 2,
       kFirstSidewaysTransition = 2,
       kLeft = 2,
       kRight = 1,
       kWestSill = 0x10 + kDoorsStandInBy,
       kEastSill = 0x1e0 - kDoorsStandInBy,
       kPageLeft = 0xff,
       kPageRight = 1,
       kRoomMask = 0x1ff,
       kPlayerToScreenMiddle = 120,
       kFurthestScroll = 0x100,
       kScrollLowFromCamera = 127,
       kScrollBand = 2 };

int GbaAlttp_SideDoorsStandIn(void) {
  return GbaAlttp_IsBakedRoomActive() && dungeon_room_index == kCorridor ? kDoorsStandInBy : 0;
}

/** Whether the way under way leads sideways into the corridor or one of its chambers. */
bool GbaAlttp_ArrivesBesideCorridor(void) {
  return GbaAlttp_IsBakedRoomActive() && overworld_screen_transition >= kFirstSidewaysTransition
      && dungeon_room_index >= kMapChamber && dungeon_room_index <= kCompassChamber;
}

/** The page step of a player in a side doorway: |engine_step|, or one at a door that stands further in. */
uint8 GbaAlttp_SideDoorStep(uint8 engine_step) {
  if (engine_step || is_standing_in_doorway != kSidewaysDoor || !GbaAlttp_SideDoorsStandIn())
    return engine_step;
  int x = link_x_coord & kRoomMask;
  if ((link_direction_last & kLeft) && x < kWestSill)
    return kPageLeft;
  if ((link_direction_last & kRight) && x > kEastSill)
    return kPageRight;
  return 0;
}

/**
 * Behind a door that stands further in, the camera belongs over the player and not at the edge
 * the scroll ended at. The picture is black at that moment.
 */
void GbaAlttp_CentreOnSideDoor(uint8 stop) {
  if (!GbaAlttp_SideDoorsStandIn())
    return;
  uint16 room_x = link_x_coord & ~kRoomMask;
  int camera = ((link_x_coord & 0x100) | stop) - kPlayerToScreenMiddle;
  camera = camera < 0 ? 0 : camera > kFurthestScroll ? kFurthestScroll
                                                     : camera;
  BG2HOFS_copy2 = BG1HOFS_copy2 = room_x + camera;
  camera_x_coord_scroll_low = camera + kScrollLowFromCamera;
  camera_x_coord_scroll_hi = camera_x_coord_scroll_low + kScrollBand;
}

/**
 * The table a chest of |room| is looked up in: this dungeon's own for its rooms, the engine's
 * |table| for every other. Both hold a room word and an item byte per chest.
 */
MemBlk GbaAlttp_ChestTable(uint16 room, MemBlk table) {
  return GbaAlttp_IsBankRoom(room) ? GbaAlttpAsset(kGbaAssetRoomChests) : table;
}
