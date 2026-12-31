/* @layer core-game-hooks @kind native */
/**
 * Outdoor tiles that an item breaks: grass, bushes, signs and light rocks.
 *
 * The handheld has one routine for the outdoor tile under an item (ROM 0x0808c254). The Hammer clears
 * both bushes and the small light rock there (0x0808c3e4), a heavy rock stays. A swung sword from the
 * second level on cuts a sign (0x0808c614). The shot of the Fire Rod (0x08117768) and the red boomerang
 * (0x08121e5c) hand it the tile under their middle once a frame. What lies hidden under the tile comes
 * out as it does when Link lifts it.
 */
#include "ground_finds.h"
#include "tool_reach.h"

#include "src/ancilla.h"
#include "src/assets.h"
#include "src/overworld.h"
#include "src/sprite.h"
#include "src/tile_detect.h"
#include "src/variables.h"
#include "src/zelda_rtl.h"

enum { kHand_Hammer = 2,
       kHand_Powder = 0x40,
       kPosition_Shovel = 1,
       kTileMask = 0xf };

typedef struct BreakableTile {
  uint16 tile, left;
  uint8 thing, debris;
} BreakableTile;

static const BreakableTile kBreakable[] = {
  {0x37e, 0xdc5, kReach_Grass, 3},
  {0x036, 0xdc7, kReach_Bush, 2},
  {0x72a, 0xdc8, kReach_Bush, 4},
  {0x101, 0xdc6, kReach_Sign, 0},
  {0x20f, 0xdca, kReach_LightRock, 1},
};

static const BreakableTile *BreakableOf(uint16 tile) {
  for (int i = 0; i < countof(kBreakable); i++)
    if (kBreakable[i].tile == tile) return &kBreakable[i];
  return NULL;
}

static uint16 PosOf(uint16 x, uint16 y) {
  return ((y - overworld_offset_base_y) & overworld_offset_mask_y) * 8 + (((x >> 3) - overworld_offset_base_x) & overworld_offset_mask_x);
}

static void ClearTile(const BreakableTile *found, uint16 pos, Point16U corner) {
  uint16 secret = Overworld_RevealSecret(pos);
  uint16 left = secret != 0 ? secret : found->left;
  overworld_tileattr[pos >> 1] = left;
  Overworld_Memorize_Map16_Change(pos, left);
  Overworld_DrawMap16(pos, left);
  nmi_load_bg_from_vram = 1;
  Sprite_SpawnImmediatelySmashedTerrain(found->debris, corner.x, corner.y);
}

bool ItemReach_BreakTile(ReachTool tool, uint16 x, uint16 y) {
  uint16 pos = PosOf(x, y);
  const BreakableTile *found = BreakableOf(overworld_tileattr[pos >> 1]);
  if (found == NULL || !(ItemReach_Of(tool) & found->thing))
    return false;
  ClearTile(found, pos, (Point16U){x & ~kTileMask, y & ~kTileMask});
  return true;
}

static ReachTool ToolInHand(void) {
  if (link_item_in_hand & kHand_Hammer) return kTool_Hammer;
  return link_item_in_hand & kHand_Powder ? kTool_Powder : kTool_Sword;
}

bool GameHook_ToolBreaksTile(uint16 *attr, uint16 x, uint16 y) {
  if (link_position_mode == kPosition_Shovel)
    return false;
  if (link_item_in_hand == 0) SparklingRock_Struck(PosOf(x * 8, y));
  uint16 tile = GetMap16toMap8Table()[overworld_tileattr[PosOf(x * 8, y) >> 1] * 4 + ((y & 8) >> 2) + (x & 1)];
  if (!ItemReach_BreakTile(ToolInHand(), x * 8, y))
    return false;
  *attr = kMap8DataToTileAttr[tile & 0x1ff];
  return true;
}
