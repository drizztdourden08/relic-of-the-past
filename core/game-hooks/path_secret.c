/* @layer core-game-hooks @kind native */
// What the drawn way asks about a thing that is not on the screen yet: whether the chest of the room has
// appeared, what makes it appear, and whether a thing of one kind lies here. It only reads, and answers 0
// while the way is not in use (path_view.h).
#include "game_hooks_internal.h"
#include "path_view.h"

enum { kFirstChestTile = 0x58,
       kChests = 6,
       kFloorTiles = 0x1000,
       kLiveSprites = 16,
       kTagShift = 8,
       kRoomRead = 1 << 30 };

// The chests that stand in the room, a bit each in the order of the room's chest list. An opened chest
// has other tiles, so it has no bit.
static int ChestsStanding(void) {
  int standing = 0;
  for (int at = 0; at < kFloorTiles; at++) {
    int upper = dung_bg2_attr_table[at] - kFirstChestTile, lower = dung_bg1_attr_table[at] - kFirstChestTile;
    if (upper >= 0 && upper < kChests) standing |= 1 << upper;
    if (lower >= 0 && lower < kChests) standing |= 1 << lower;
  }
  return standing;
}

// Bits 0-5 the chests that stand here, bits 8-15 and 16-23 the two tags of the room, bit 30 set as a sign
// that a room was read. 0 outdoors.
EMSCRIPTEN_KEEPALIVE
int WasmPathRoomSecret(void) {
  if (!PathView_IsOn() || !player_is_indoors) return 0;
  return ChestsStanding() | dung_hdr_tag[0] << kTagShift | dung_hdr_tag[1] << kTagShift * 2 | kRoomRead;
}

// The live tiles of the room he stands in, a byte each: the upper floor, then the lower one. 0 outdoors.
EMSCRIPTEN_KEEPALIVE
int WasmPathRoomTiles(void) {
  return PathView_IsOn() && player_is_indoors ? (int)(uintptr_t)dung_bg2_attr_table : 0;
}

// 1 when a sprite of |type| is on the screen.
EMSCRIPTEN_KEEPALIVE
int WasmPathHasSprite(int type) {
  if (!PathView_IsOn()) return 0;
  for (int k = 0; k < kLiveSprites; k++)
    if (sprite_state[k] != 0 && sprite_type[k] == type) return 1;
  return 0;
}
