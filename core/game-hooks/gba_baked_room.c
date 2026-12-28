/* @layer core-game-hooks @kind native */
/**
 * Installs a bank room the way the second cartridge's own engine consumes it.
 *
 * The port ships each room pre-expanded: three flat tilemap layers and a collision byte per
 * cell per layer. Its engine draws those directly and never runs a drawing program, so this
 * loader does the same: copy the layers into the engine's map buffers, fold the two upper
 * layers into one with the port's layer-wide priority preserved per tile, install the port's
 * own collision, then register the verified door records through the engine's door path so
 * shutters, exits and teleport travel stay native. The attribute overlay carries the few
 * per-cell translations into this engine's attribute language (exit doorway stripes, and
 * corrections where the collision conversion is still wrong).
 *
 * A bank id with no room installs a sealed void instead, so a stray edge transition parks the
 * player in a dead room instead of reaching the base grid. With the dungeon absent or the
 * setting off, the loader declines and the vanilla path runs untouched.
 */
#include "gba_alttp_internal.h"

#include <string.h>

#include "src/variables.h"
#include "src/zelda_rtl.h"
#include "src/dungeon.h"

enum { kCellsPerLayer = 4096,
       kLayerBytes = 0x2000,
       kAttrBytes = 0x1000,
       kLayersPerRoom = 3 };
enum { kAttrSolid = 0x01 };

bool GbaAlttp_IsBakedRoomActive(void) {
  return player_is_indoors && GbaAlttp_IsBankRoom(dungeon_room_index);
}

/**
 * Collision comes from the engine's own attribute pass over the installed words. It is the same
 * derivation every vanilla room gets, and the one the stream era already proved correct for
 * these rooms. The port's converted collision arrays stay in the container as diagnostics
 * only; installing them directly put water on statues and holes in walls (the conversion's
 * tile-id masking bug). Void rooms are the exception: their sealed attributes must survive,
 * so the pass stands down for them.
 */
bool GbaAlttp_SkipAttrLoadForVoidRoom(void) {
  return GbaAlttp_IsBakedRoomActive() && GbaAlttpFindRoom(dungeon_room_index) < 0;
}

static void InstallVoidRoom(void) {
  memset(dung_bg2, 0, kLayerBytes);
  memset(dung_bg1, 0, kLayerBytes);
  memset(dung_bg2_attr_table, kAttrSolid, kAttrBytes);
  memset(dung_bg1_attr_table, kAttrSolid, kAttrBytes);
  dung_layout_and_starting_quadrant = 0;
}

/** Runs at the tail of the attribute pass, so the corrections land on the derived table. */
void GbaAlttp_ApplyBakedAttrOverlay(void) {
  if (!GbaAlttp_IsBakedRoomActive())
    return;
  int index = GbaAlttpFindRoom(dungeon_room_index);
  if (index < 0)
    return;
  MemBlk overlay = FindIndexInMemblk(GbaAlttpAsset(kGbaAssetAttrOverlays), index);
  for (size_t at = 0; at + 4 <= overlay.size; at += 4) {
    uint16 cell = (uint16)(overlay.ptr[at + 1] | (overlay.ptr[at + 2] << 8));
    if (cell >= kCellsPerLayer)
      continue;
    (overlay.ptr[at] ? dung_bg1_attr_table : dung_bg2_attr_table)[cell] = overlay.ptr[at + 3];
  }
  GbaAlttp_MirrorWaterRoomCollision();
}

/**
 * Let this dungeon's room tags run, minus the ones this engine has no handler for.
 *
 * Tags drive a room's behaviour - prize doors, switch-held doors, heart rewards - and the
 * cartridge stores them in the engine's own numbering, so they can be passed straight
 * through. Its own additions sit past the end of the handler table, where the vanilla
 * dispatch would read off the end of the array, so those are dropped instead.
 */
enum {
  kTagHandlerCount = 64,
};

/* The two boss room tags, 0x15 and 0x25, have rules of their own here (gba_sword_parts.c). */
static uint8 RemapRoomTag(uint8 tag) {
  return tag >= kTagHandlerCount ? 0 : tag;
}

void GbaAlttp_FilterRoomTags(uint8 *first, uint8 *second) {
  if (!GbaAlttp_IsBankRoom(dungeon_room_index))
    return;
  *first = RemapRoomTag(*first);
  *second = RemapRoomTag(*second);
}

static void RegisterDoors(uint16 room) {
  const uint16 *doors = GbaAlttp_GetRoomDoors(room);
  if (!doors)
    return;
  Dungeon_PrepDoorDrawLayer();
  for (int i = 0; doors[i] != 0xffff; i++)
    RoomData_DrawObject_Door(doors[i]);
  /* The door pass advances the step counter of the attribute pass. A warp, a fall and a
     staircase run that pass over the frames after this load and need it to start at zero. */
  uint8 pass_step = overworld_map_state;
  Dungeon_LoadDoorAttribute();
  overworld_map_state = pass_step;
}

bool GbaAlttp_LoadBakedRoom(void) {
  if (!GbaAlttp_IsBakedRoomActive())
    return false;
  int index = GbaAlttpFindRoom(dungeon_room_index);
  if (index < 0) {
    InstallVoidRoom();
    return true;
  }

  MemBlk bottom = FindIndexInMemblk(GbaAlttpAsset(kGbaAssetRoomLayersSnes), index * kLayersPerRoom + 0);
  MemBlk middle = FindIndexInMemblk(GbaAlttpAsset(kGbaAssetRoomLayersSnes), index * kLayersPerRoom + 1);
  MemBlk top = FindIndexInMemblk(GbaAlttpAsset(kGbaAssetRoomLayersSnes), index * kLayersPerRoom + 2);
  if (bottom.size != kLayerBytes || middle.size != kLayerBytes || top.size != kLayerBytes) {
    InstallVoidRoom();
    return true;
  }

  /* The room's tiles bring what each of them does along. A door loads the map alone, so the last
     room would otherwise keep the walls and floors of the tile set before it. */
  GbaAlttpSyncRoomTiles();
  GbaAlttp_ApplyDungeonTileAttr();
  GbaAlttpFoldLayers(GbaAlttp_GetRoomHeader(dungeon_room_index), (const uint16 *)bottom.ptr,
                     (const uint16 *)middle.ptr, (const uint16 *)top.ptr);

  /* The engine only refreshes the animated tile frames on a full dungeon load, while a room
     transition leaves the base game's frames sitting in the window this dungeon draws from. */
  GbaAlttp_ApplyAnimatedTiles();

  /* The cartridge's own layout byte: the camera scrolls freely over the quarters it joins and
     slides from one to the next where it keeps them apart, as on the cartridge. */
  dung_layout_and_starting_quadrant = GbaAlttp_BakedRoomLayout(dungeon_room_index);
  GbaAlttp_ResetWaterRoom();
  RegisterDoors(dungeon_room_index);
  GbaAlttp_RegisterBakedStairs(dungeon_room_index);
  GbaAlttp_RegisterRoomObjects(dungeon_room_index);
  GbaAlttp_RegisterPushBlocks(dungeon_room_index);
  GbaAlttp_RegisterBakedTorches(dungeon_room_index);
  return true;
}
