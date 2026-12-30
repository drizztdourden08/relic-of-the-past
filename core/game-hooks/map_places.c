/* @layer core-game-hooks @kind native */
// The covered places outside, as the player finds them.
//
// The game writes one bit when a bomb opens a wall and another when a big rock gives a stair free. What
// lies under a bush, a small rock or a grave it does not write at all: the cover is back when he returns.
// So the map asks the ground itself, and map_memory.c keeps the answer.
#include "game_hooks_internal.h"
#include "gba_alttp.h"
#include "map_places.h"
#include "src/overworld.h"

enum {
  kTile_Hole = 0xdcc,
  kTile_Warp = 0x212,
  kTile_GraveHole = 0xddb,
  kTreeArea = 0x02,
  kTreePlace = 127,
  kTreeCut = 0x20,
  kSprite_DashItem = 0x3b,
  kDashItem_Tree = 2,
  kTreeFalls = 2,
  kSprites = 16,
  kPyramidArea = 0x5b,
  kPyramidPlace = 133,
  kGateCell = 28 * 64 + 43,
};

typedef struct {
  uint16 place;
  uint8 area;
  uint16 pos;
  uint16 tile;
} CoveredPlace;

static const CoveredPlace kCovered[] = {
  {122, 0x00, 0x10e0, kTile_Hole},
  {124, 0x15, 0x0788, kTile_Hole},
  {125, 0x1b, 0x0570, kTile_Hole},
  {118, 0x40, 0x10e0, kTile_Hole},
  {129, 0x14, 0x0508, kTile_GraveHole},
  {kWarpPlace | 0x05, 0x05, 0x1d4a, kTile_Warp},
  {kWarpPlace | 0x10, 0x10, 0x0b2e, kTile_Warp},
  {kWarpPlace | 0x2f, 0x2f, 0x0bb2, kTile_Warp},
  {kWarpPlace | 0x30, 0x30, 0x1d94, kTile_Warp},
  {kWarpPlace | 0x33, 0x33, 0x02a8, kTile_Warp},
  {kWarpPlace | 0x35, 0x35, 0x0f56, kTile_Warp},
};

// The ground under the tree is open once the first fight with Agahnim is over, but the tree still stands
// on it. It gives the hole free when the player runs into it.
static bool TreeFallsNow(void) {
  if (overworld_screen_index != kTreeArea || !(save_ow_event_info[kTreeArea] & kTreeCut)) return false;
  for (int k = 0; k < kSprites; k++)
    if (sprite_state[k] && sprite_type[k] == kSprite_DashItem && sprite_graphics[k] == kDashItem_Tree)
      return sprite_ai_state[k] >= kTreeFalls;
  return false;
}

// The gate of the added palace is there only while the player has that palace turned on.
static bool PyramidGateStands(void) {
  return overworld_screen_index == kPyramidArea && GbaAlttp_IsAvailable() && GbaAlttp_IsExtraDungeonEnabled();
}

bool MapPlace_IsOpenNow(uint16 place) {
  if (place == kTreePlace) return TreeFallsNow();
  if (place == kPyramidPlace) return PyramidGateStands();
  for (int i = 0; i < countof(kCovered); i++)
    if (kCovered[i].place == place)
      return overworld_screen_index == kCovered[i].area && dung_bg2[kCovered[i].pos >> 1] == kCovered[i].tile;
  return false;
}
