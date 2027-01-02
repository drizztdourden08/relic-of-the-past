/* @layer core-game-hooks @kind native */
/**
 * Link while he digs up or down.
 *
 * The original draws him facing right then. The handheld has six more frames of him (rows 182 to 187 of
 * its pose tables at 0x08169180, 0x081697a0, 0x0816a0ec and 0x0816a2f1), and each is put together from
 * pictures the original has: a body of another pose and the Shovel, turned.
 */
#include "shovel.h"

#include "src/variables.h"

enum {
  kPose_Shovel = 12,
  kFrames = 3,
  kFlipX = 0x4000,
  kFlips = 0xc000,
  kBig = 2,
  kOffLeft = 0xf8,
  kInvisible = 12,
  kLowerHalf = 8,
  kShovelUpright = 64,
  kShovelLaid = 65,
};

typedef struct DigFrame {
  uint8 body;             // the pose whose pictures are used
  int8 head_x, head_y;
  bool is_lower_flipped;
  int8 tool_x, tool_y;
  uint8 tool;
  bool is_tool_flipped;
} DigFrame;

static const DigFrame kDig[2][kFrames] = {
  {
    {16, 0, -1, false, 0, -1, kShovelLaid, true},
    {69, 0, 0, false, -2, -3, kShovelLaid, true},
    {67, 1, 0, false, -8, 1, kShovelLaid, false},
  },
  {
    {20, 0, 0, false, -3, 12, kShovelUpright, false},
    {22, 1, 1, true, -1, 13, kShovelUpright, false},
    {173, 0, 0, false, -9, 2, kShovelLaid, false},
  },
};

// The three entries the original filled, front to back: [does he stand in grass or water][last frame].
static const uint8 kEntries[2][2][3] = {{{4, 7, 8}, {2, 3, 4}}, {{0, 9, 10}, {4, 5, 6}}};

typedef struct Entry {
  uint16 look;
  uint8 x, y;
  bool is_body;
} Entry;

static Entry EntryAt(uint16 look, bool is_flipped, int x, int y, bool is_body) {
  return (Entry){(uint16)((look & ~kFlips) | (is_flipped ? kFlipX : 0)), (uint8)x, (uint8)y, is_body};
}

static void Store(int slot, Entry entry) {
  OamEnt *oam = &oam_buf[slot];
  WORD(oam->charnum) = entry.look;
  oam->x = entry.x;
  oam->y = entry.y;
  bytewise_extended_oam[slot] = kBig | (entry.x >= kOffLeft);
  g_oam_player[slot] = entry.is_body;
}

void GameHook_ShovelPose(uint8 pose, uint8 frame, uint8 x, uint8 y) {
  if (pose != kPose_Shovel || frame >= kFrames || link_visibility_status == kInvisible || !Handheld_DigsUpOrDown())
    return;
  const DigFrame *dig = &kDig[link_direction_facing >> 1][frame];
  const uint8 *slots = kEntries[draw_water_ripples_or_grass != 0][frame == kFrames - 1];
  int base = sort_sprites_offset_into_oam_buffer >> 2;
  bool was_tool_first = frame != kFrames - 1;
  uint16 tool_look = WORD(oam_buf[base + slots[was_tool_first ? 0 : 2]].charnum);
  uint16 head_look = WORD(oam_buf[base + slots[was_tool_first ? 1 : 0]].charnum);
  uint16 lower_look = WORD(oam_buf[base + slots[was_tool_first ? 2 : 1]].charnum);

  Entry head = EntryAt(head_look, false, x + dig->head_x, y + dig->head_y, true);
  Entry lower = EntryAt(lower_look, dig->is_lower_flipped, x, y + kLowerHalf, true);
  Entry tool = EntryAt(tool_look, dig->is_tool_flipped, x + dig->tool_x, y + dig->tool_y, false);
  bool is_tool_in_front = link_direction_facing != 0;
  Store(base + slots[0], is_tool_in_front ? tool : head);
  Store(base + slots[1], is_tool_in_front ? head : lower);
  Store(base + slots[2], is_tool_in_front ? lower : tool);
  link_dma_graphics_index = dig->body * 2;
  link_dma_var5 = dig->tool;
}
