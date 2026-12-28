/* @layer core-game-hooks @kind native */
/**
 * The three room tags this dungeon adds to the base game's set, and its two floor overlays.
 *
 * The cartridge's tag table (0x08152AC4) carries three handlers past the base game's last one.
 * The room loader blanks those numbers for the engine's own table, so they run here, once a
 * frame, straight from the room header, and keep no state of their own:
 *
 *   0x40 (0x0807B7C0)  the left half of the room is clear of enemies: a staircase appears.
 *   0x41 (0x0807B244)  stepping on a star tile swaps holes and floor through an overlay.
 *   0x42 (0x0807A088)  a door stays open while a floor plate is held down.
 *
 * 0x41 and 0x42 are the base game's star tile and hold-door tags with narrower switch tests
 * (0x0807B100 takes star tiles only, 0x08079F90 plates only). Both share one room, so with the
 * engine's wider test a star tile would open the door and the plate would swap the floor.
 */
#include "gba_alttp_internal.h"

#include "src/variables.h"
#include "src/dungeon.h"
#include "src/load_gfx.h"
#include "src/misc.h"
#include "src/sprite.h"

enum {
  kTagClearHalfForStairs = 0x40,
  kTagStarTileFloor = 0x41,
  kTagPlateHoldsDoor = 0x42,
  kHeaderTags = 5,
  kHeaderTagCount = 2,
  kBaseOverlayCount = 0x13,
  kRow = 64,
  kSpriteSlots = 16,
  kSpriteIgnoredForClear = 0x40,
  kBlockOnSwitch = 5,
};

enum {
  kAttrPlate = 0x2323,
  kAttrStarFirst = 0x3a3a,
  kAttrStarSecond = 0x3b3b,
  kAttrStairs = 0x1d,
  kAttrStairSide = 1,
  kAttrStairPost = 2,
};

/* The revealed staircase: cell, size and tile sources are literals of routine 0x080847A8. */
enum {
  kStairsCell = 46 * kRow + 14,
  kStairsSize = 4,
  kStairsTiles = 0x10e8,
  kStairsRimTile = 0x5fa,
  kStairsFloorTiles = 4,
  kStairsKind = 2,
  kSfxSecret = 0x1b,
  kSfxDoorOpens = 0x25,
};

/** The engine's switch test, narrowed to the two attribute words one tag answers to. */
static bool SteppedOn(uint16 first, uint16 second, uint16 *found) {
  static const int8 kProbeStep[] = { 0, kRow, 1 - kRow, kRow };
  word_7E04B6 = 0;
  if (flag_is_link_immobilized || link_auxiliary_state)
    return false;
  int p = RoomTag_GetTilemapCoords();
  for (int i = 0; i < 4; i++) {
    p += kProbeStep[i];
    uint16 t = WORD(dung_bg2_attr_table[p]);
    if (t != first && t != second)
      continue;
    if (t != WORD(dung_bg2_attr_table[p + kRow]))
      return false;
    word_7E04B6 = (uint16)p;
    *found = t;
    return true;
  }
  return false;
}

static void RunStarTileFloor(void) {
  uint16 star;
  if (!dung_overlay_to_load)
    dung_overlay_to_load = kBaseOverlayCount;
  if (!SteppedOn(kAttrStarFirst, kAttrStarSecond, &star))
    return;
  uint8 wanted = (uint8)(kBaseOverlayCount + (star == kAttrStarSecond));
  if (wanted == dung_overlay_to_load)
    return;
  dung_overlay_to_load = wanted;
  dung_load_ptr_offs = 0;
  subsubmodule_index = 0;
  sound_effect_2 = kSfxSecret;
  submodule_index = 3;
  byte_7E04BC ^= 1;
  Dungeon_RestoreStarTileChr();
}

/** A pushed block resting on a switch decides the door by itself, as in the base game. */
static bool BlockDecidesDoor(uint16 *down) {
  for (uint16 i = 0; i != dung_index_of_torches_start; i += 2) {
    if (dung_replacement_tile_state[i >> 1] != kBlockOnSwitch)
      continue;
    *down = related_to_trapdoors_somehow;
    return *down != 0xffff;
  }
  return false;
}

static void RunPlateHoldsDoor(void) {
  uint16 plate, down;
  if (!BlockDecidesDoor(&down))
    down = !dung_flag_somaria_block_switch && !dung_flag_statechange_waterpuzzle &&
           !SteppedOn(kAttrPlate, kAttrPlate, &plate);
  if (down == dung_flag_trapdoors_down)
    return;
  dung_flag_trapdoors_down = down;
  dung_cur_door_pos = 0;
  door_animation_step_indicator = 0;
  if (!down)
    sound_effect_2 = kSfxDoorOpens;
  submodule_index = 5;
}

/** The cartridge's count (0x080CAFB4) looks at one half of the room only: the left one. */
static bool LeftHalfIsClear(void) {
  for (int i = 0; i < kSpriteSlots; i++) {
    if (sprite_state[i] && !(sprite_flags4[i] & kSpriteIgnoredForClear) && !(sprite_x_hi[i] & 1))
      return false;
  }
  return Sprite_CheckIfOverlordsClear();
}

static void WriteStairsCollision(int j) {
  static const uint8 kEnds[] = { kAttrStairPost, 0, 0, kAttrStairPost };
  static const uint8 kSteps[] = { kAttrStairSide, kAttrStairs, kAttrStairs, kAttrStairSide };
  for (int c = 0; c < kStairsSize; c++) {
    dung_bg1_attr_table[j + c] = kEnds[c];
    dung_bg1_attr_table[j + kRow + c] = kSteps[c];
    dung_bg2_attr_table[j + 3 * kRow + c] = kEnds[c];
    dung_bg2_attr_table[j + 2 * kRow + c] = kSteps[c];
    dung_bg2_attr_table[j + 4 * kRow + c] = 0;
  }
  for (int c = 1; c <= 2; c++) {
    dung_bg1_attr_table[j + 2 * kRow + c] = kAttrStairs;
    dung_bg2_attr_table[j + kRow + c] = kAttrStairs;
  }
  for (int row = 0; row < 2; row++) {
    dung_bg2_attr_table[j + row * kRow] = kAttrStairPost;
    dung_bg2_attr_table[j + row * kRow + 3] = kAttrStairPost;
  }
}

static void DrawStairs(int j) {
  const uint16 *steps = SrcPtr(kStairsTiles);
  uint16 rim = SrcPtr(kStairsRimTile)[0];
  dung_bg2[j + kStairsSize * kRow - 1] = rim;
  dung_bg2[j + kStairsSize * kRow + kStairsSize] = rim;
  for (int c = 0; c < kStairsSize; c++) {
    for (int r = 0; r < kStairsSize; r++)
      dung_bg2[j + r * kRow + c] = steps[c * kStairsSize + r];
    dung_bg2[j + kStairsSize * kRow + c] = SrcPtr(dung_floor_1_filler_tiles + kStairsFloorTiles + 2 * (c & 1))[0];
  }
  int dst = 0;
  for (int block = 0; block < 4; block++)
    dst = Dungeon_PrepOverlayDma_nextPrep(dst, (uint16)(2 * (j - 1 + (block & 1) * 2 + (block >> 1) * kRow)));
  nmi_copy_packets_flag = 1;
}

static void RunClearHalfForStairs(void) {
  if (dung_bg2_attr_table[kStairsCell + kRow + 1] == kAttrStairs || !LeftHalfIsClear())
    return;
  sound_effect_2 = kSfxSecret;
  DrawStairs(kStairsCell);
  WriteStairsCollision(kStairsCell);
  kind_of_in_room_staircase = kStairsKind;
}

void GbaAlttp_RunRoomTags(void) {
  if (!GbaAlttp_IsBakedRoomActive())
    return;
  const uint8 *header = GbaAlttp_GetRoomHeader(dungeon_room_index);
  for (int k = 0; header && k < kHeaderTagCount && submodule_index == 0; k++) {
    uint8 tag = header[kHeaderTags + k];
    if (tag == kTagClearHalfForStairs)
      RunClearHalfForStairs();
    else if (tag == kTagStarTileFloor)
      RunStarTileFloor();
    else if (tag == kTagPlateHoldsDoor)
      RunPlateHoldsDoor();
  }
}

const uint8 *GbaAlttp_GetRoomOverlay(uint8 overlay) {
  if (overlay < kBaseOverlayCount || !GbaAlttp_IsBakedRoomActive())
    return NULL;
  return FindIndexInMemblk(GbaAlttpAsset(kGbaAssetRoomOverlays), (size_t)(overlay - kBaseOverlayCount)).ptr;
}
