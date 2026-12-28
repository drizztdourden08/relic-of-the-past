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
enum { kAttrSolid = 0x01,
       kPriority = 0x2000 };
enum { kModeWater = 4,
       kModeLowerStorey = 6 };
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

static bool TileHasVisiblePixels(uint16 map_word) {
  int tile = map_word & 0x3ff;
  const uint8 *gfx = GbaAlttpRoomTile(tile);
  for (int i = 0; i < 32; i++) {
    if (gfx[i])
      return true;
  }
  return false;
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
 * Whether this room spawns the fixtures whose palettes differ from the base game's.
 *
 * The adjustment belongs only to those rooms: applied everywhere it would recolour other
 * rooms' enemies, which share the same characters.
 */
bool GbaAlttp_RoomHasFixtures(void) {
  static uint16 cached_room = 0xffff;
  static bool cached_result;
  if (!GbaAlttp_IsPalaceActive())
    return false;
  if (dungeon_room_index != cached_room) {
    cached_room = dungeon_room_index;
    cached_result = false;
    const uint8 *src = GbaAlttp_GetRoomSprites(dungeon_room_index);
    if (src) {
      for (src++; *src != 0xff; src += 3) {
        uint8 type = src[2];
        if (type == 0x5d || type == 0x66 || type == 0x67) {
          cached_result = true;
          break;
        }
      }
    }
  }
  return cached_result;
}

/**
 * Palettes for the dungeon's fixtures.
 *
 * Their art is already in the room's own sheets and the engine names the right characters
 * for it; what the cartridge does differently is the palette each one draws with, read from
 * its live object attribute memory in the room itself. The cannons also rise to the top
 * object priority: on the cartridge they draw in front of the covering layer (objects win
 * priority ties there), and this engine's equivalent is the priority level that beats a
 * priority-promoted upper layer.
 */
enum {
  kOamPaletteMask = 0x0e,
  kOamPaletteShift = 1,
  kOamPriorityMask = 0x30,
  kOamPriorityShift = 4,
  kPriorityInFront = 3,  /* every fixture: measured at one depth on the cartridge, all in front */
  kCannonCharClosed = 0x2e,
  kCannonCharOpen = 0x0e,
  kBallChar = 0x24,
  kRollerCharFirst = 0x88,
  kRollerCharLast = 0x9e,
  kCannonPalette = 6,
  kBallPalette = 4,
  kRollerPalette = 6,
  kNoPalette = 0xff,
};

/**
 * Palette and depth for one fixture character.
 *
 * Depth needs translating, not copying: on the cartridge these objects sit in front of every
 * background but the topmost, while the level this engine gives them draws behind even plain
 * floor - which is why a roller could damage the player without ever appearing.
 */
static uint8 FixturePalette(uint8 charnum, uint8 *priority) {
  if (charnum == kCannonCharClosed || charnum == kCannonCharOpen) {
    *priority = kPriorityInFront;
    return kCannonPalette;
  }
  if (charnum == kBallChar) {
    *priority = kPriorityInFront;
    return kBallPalette;
  }
  if (charnum >= kRollerCharFirst && charnum <= kRollerCharLast) {
    *priority = kPriorityInFront;
    return kRollerPalette;
  }
  return kNoPalette;
}

uint8 GbaAlttp_AdjustSpriteOamFlags(uint8 charnum, uint8 flags) {
  if (!GbaAlttp_RoomHasFixtures())
    return flags;
  uint8 priority = 0;
  uint8 palette = FixturePalette(charnum, &priority);
  if (palette == kNoPalette)
    return flags;
  flags = (uint8)((flags & ~kOamPaletteMask) | (palette << kOamPaletteShift));
  return (uint8)((flags & ~kOamPriorityMask) | (priority << kOamPriorityShift));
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
  /* Opens a boss room's shutter once this palace's crystal is held. */
  kTagBossPrizeDoor = 21,
  /* Opens the same shutter once every sprite in the room is dead. */
  kTagRoomClearDoor = 10,
};

/**
 * One tag, translated into what this engine can actually carry out.
 *
 * The prize-door tag asks whether the player holds this palace's crystal, and reads the bit to
 * test from a fifteen-entry table indexed by the palace. This dungeon's index lands on an entry
 * that is zero, so the test is false however the fight goes and the shutter can never reopen -
 * a room the player would be walked into and left in. Its partner, the tag that hands out the
 * prize, is worse than useless: it ends the dungeon through an exit table this dungeon has no
 * row in, and the engine asserts on the lookup.
 *
 * The room-clear tag opens that same shutter on the condition this room actually expresses -
 * everything in it is dead - so the fight, the shutter and the way onward all work, and none of
 * it is a second mechanism running alongside the engine's own.
 */
static uint8 RemapRoomTag(uint8 tag) {
  if (tag >= kTagHandlerCount)
    return 0;
  return tag == kTagBossPrizeDoor ? kTagRoomClearDoor : tag;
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

/**
 * Stack the cartridge's three layers onto the engine's two.
 *
 * The cartridge draws a floor, a middle layer and a top layer whose visible tiles cover the
 * player. What the middle layer is decides the stacking, and the room header says which:
 *
 * - Most rooms leave it empty, so the top layer takes the upper map with its priority bit.
 * - A water room (mode 4) uses it for the half-transparent surface, which the engine's
 *   translucent mode renders from the upper map; the top layer folds into the floor.
 * - A room with a lower storey (mode 6) uses it for the floor seen through the gaps of the
 *   upper one. The engine shows the upper map behind the lower one in that mode, so the
 *   middle layer goes there alone and the top layer folds into the floor with its priority.
 * - A dark room uses it for the black mask with the lamp's cone cut out, in front of
 *   everything, so it takes the upper map with priority and the top layer folds down too.
 *
 * Folding the top layer into the floor loses nothing where both hold the same tile, which is
 * every folded cell of the lower-storey room and all but 40 of the dark room's.
 */
static void FoldLayers(const uint8 *header, const uint16 *bottom, const uint16 *middle, const uint16 *top) {
  int mode = header ? header[0] >> 5 : 0;
  bool dark_mask = GbaAlttp_IsDarkMaskRoom();
  bool middle_alone = mode == kModeWater || mode == kModeLowerStorey || dark_mask;
  uint16 top_bits = mode == kModeWater ? 0 : kPriority;
  uint16 middle_bits = dark_mask ? kPriority : 0;
  for (int i = 0; i < kCellsPerLayer; i++) {
    bool top_visible = TileHasVisiblePixels(top[i]);
    uint16 covering = (uint16)(top[i] | top_bits);
    if (middle_alone) {
      dung_bg2[i] = top_visible ? covering : bottom[i];
      dung_bg1[i] = (uint16)(middle[i] | middle_bits);
    } else {
      dung_bg2[i] = bottom[i];
      dung_bg1[i] = top_visible ? covering : middle[i];
    }
  }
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

  GbaAlttpSyncRoomTiles();
  FoldLayers(GbaAlttp_GetRoomHeader(dungeon_room_index), (const uint16 *)bottom.ptr,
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
  GbaAlttp_RegisterBakedTorches(dungeon_room_index);
  return true;
}
