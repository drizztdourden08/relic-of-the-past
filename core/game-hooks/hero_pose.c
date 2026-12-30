/* @layer core-game-hooks @kind native */
// The hero with all he carries, for the gear page of a menu: the game's own drawing routine lays out a pose
// that is asked for, with the sword, the shield, the tunic and the bow he has now, and the finished pieces
// are put together into a small picture. Beside every pixel stands the piece it belongs to, so a line of the
// menu can end on the very spot.
//
// It runs between two frames on a copy of WRAM that goes back afterwards, so nothing of the game changes.
#include "game_hooks_internal.h"
#include "other_players.h"
#include "src/load_gfx.h"
#include "src/misc.h"
#include "src/player.h"
#include "src/player_oam.h"
#include <stdlib.h>

extern uint8 g_link_hide_debug[6];

enum {
  kRamBytes = 0x20000,
  kSide = 64,
  kAt = 24,  // the hero's own place in the picture
  kEntries = 12,
  kHidden = 0xf0,
  kDown = 2,
  kHeldFrames = 8,  // the sword is held out to the side, ready for the spin
  kPlainSword = 1,  // drawn without the sparkle at the tip
  kBowInHand = 16,
  kBowSteps = 3,
  kBodyRow = 7,
  kGearRow = 5,
  kRowColors = 16,
  kHandColor = 13,
  kTrailColor = 10,  // of the gear row: the arc a swinging sword leaves behind
  kSheetBase = 0x8000,
  kLowSheet = 0x200,
  kLowSword = 0x180,
  kLowShield = 0xc0,
};

enum { kPose_Guard, kPose_Charge, kPose_Bow, kPose_Kinds };

enum { kPiece_None, kPiece_Head, kPiece_Mail, kPiece_Sword, kPiece_Shield, kPiece_Bow, kPiece_Hand };

static struct {
  uint8 colors[kSide * kSide * 4];
  uint8 pieces[kSide * kSide];
} s_picture;

static uint8 *s_ram_copy;
static uint8 s_sword;

static void ClearState(void) {
  main_module_index = player_is_indoors ? 7 : 9;
  submodule_index = 0;
  link_player_handler_state = 0;
  link_force_hold_sword_up = link_is_bunny_mirror = draw_water_ripples_or_grass = 0;
  link_grabbing_wall = bitmask_of_dragstate = link_animation_steps = 0;
  link_is_in_deep_water = link_pose_for_item = player_unk1 = link_auxiliary_state = 0;
  link_electrocute_on_touch = player_near_pit_state = link_state_bits = link_unk_master_sword = 0;
  link_item_in_hand = link_position_mode = button_mask_b_y = button_b_frames = 0;
  link_picking_throw_state = link_visibility_status = link_cape_mode = countdown_for_blink = 0;
  link_delay_timer_spin_attack = player_handler_timer = 0;
  is_standing_in_doorway = palette_swap_flag = sort_sprites_setting = 0;
  link_z_coord = 0xffff;
  link_direction_facing = kDown;
  sram_progress_indicator = 1;
}

static void SetPose(int kind, int step) {
  ClearState();
  link_x_coord = BG2HOFS_copy2 + kSide;
  link_y_coord = BG2VOFS_copy2 + kSide;
  if (kind == kPose_Charge) {
    button_mask_b_y = 0x80;
    button_b_frames = kHeldFrames;
    link_sword_type = kPlainSword;
  } else if (kind == kPose_Bow) {
    link_item_in_hand = kBowInHand;
    player_handler_timer = (uint8)(step % kBowSteps);
  }
}

static void ReadRow(int row, uint16 *colors) {
  const Ppu *ppu = g_zenv.ppu;
  memcpy(colors, aux_palette_buffer + 0x80 + row * kRowColors, kRowColors * sizeof(uint16));
  if (row == kBodyRow && ppu->playerPalActive) {
    memcpy(colors, ppu->cgram + kPpuPlayerPalBase, kRowColors * sizeof(uint16));
  } else if (row == kBodyRow) {
    memcpy(colors + 1, kPalette_ArmorAndGloves + (link_armor < 3 ? link_armor : 0) * 15, 15 * sizeof(uint16));
    if (link_item_gloves == 1 || link_item_gloves == 2) colors[kHandColor] = kGlovesColor[link_item_gloves - 1];
  } else if (row == kGearRow) {
    int sword = s_sword >= 1 && s_sword <= 4 ? s_sword - 1 : 0;
    int shield = link_shield_type >= 1 && link_shield_type <= 3 ? link_shield_type - 1 : 0;
    memcpy(colors + 9, kPalette_Sword + sword * 3, 3 * sizeof(uint16));
    memcpy(colors + 12, kPalette_Shield + shield * 4, 4 * sizeof(uint16));
  }
}

// The streamed tiles stand in the first columns of the sprite page's first two rows; all else, the shadow
// and the ground under him, is no part of the picture.
static const uint8 *TileOf(int chr, uint8 *piece) {
  int column = chr & 0xf, low = chr >> 4;
  if (chr >= 0x20 || column > 10) return NULL;
  const uint8 *sheet = kLinkGraphics - kSheetBase;
  if (column < 2) return *piece = kPiece_Head, sheet + dma_source_addr_3 + column * 0x20 + low * kLowSheet;
  if (column < 4) return *piece = kPiece_Mail, sheet + dma_source_addr_4 + (column - 2) * 0x20 + low * kLowSheet;
  if (column == 4) return *piece = kPiece_Mail, sheet + (low ? dma_source_addr_2 : dma_source_addr_5);
  if (column < 7) return *piece = kPiece_Sword, g_ram + dma_source_addr_6 + (column - 5) * 0x20 + low * kLowSword;
  if (column < 9) return *piece = kPiece_Shield, g_ram + dma_source_addr_7 + (column - 7) * 0x20 + low * kLowShield;
  return *piece = kPiece_Bow, g_ram + (low ? dma_source_addr_13 : dma_source_addr_8) + (column - 9) * 0x20;
}

static void PutPixel(int x, int y, uint16 color, uint8 piece) {
  if (x < 0 || y < 0 || x >= kSide || y >= kSide) return;
  int at = y * kSide + x;
  for (int i = 0; i < 3; i++) {
    int part = color >> (i * 5) & 0x1f;
    s_picture.colors[at * 4 + i] = (uint8)(part << 3 | part >> 2);
  }
  s_picture.colors[at * 4 + 3] = 255;
  s_picture.pieces[at] = piece;
}

static void PutTile(const OamEnt *oam, int chr, int left, int top) {
  uint8 piece = kPiece_None;
  const uint8 *tile = TileOf(chr, &piece);
  if (tile == NULL) return;
  int row = oam->flags >> 1 & 7;
  uint16 colors[kRowColors];
  ReadRow(row, colors);
  for (int i = 0; i < 64; i++) {
    int x = oam->flags & 0x40 ? 7 - (i & 7) : i & 7, y = oam->flags & 0x80 ? 7 - (i >> 3) : i >> 3;
    int bit = 7 - x;
    int color = (tile[y * 2] >> bit & 1) | (tile[y * 2 + 1] >> bit & 1) << 1 |
                (tile[y * 2 + 16] >> bit & 1) << 2 | (tile[y * 2 + 17] >> bit & 1) << 3;
    bool hand = row == kBodyRow && color == kHandColor;
    bool trail = piece == kPiece_Sword && row == kGearRow && color == kTrailColor;
    if (color && !trail) PutPixel(left + (i & 7), top + (i >> 3), colors[color], hand ? kPiece_Hand : piece);
  }
}

static void PutEntry(int at, uint8 from_x, uint8 from_y) {
  const OamEnt *oam = &oam_buf[at];
  if (oam->y == kHidden) return;
  int cells = bytewise_extended_oam[at] & 2 ? 2 : 1;
  int left = kAt + (int8)(oam->x - from_x), top = kAt + (int8)(oam->y - from_y);
  for (int i = 0; i < cells * cells; i++) {
    int x = i % cells, y = i / cells;
    int tile_x = oam->flags & 0x40 ? cells - 1 - x : x, tile_y = oam->flags & 0x80 ? cells - 1 - y : y;
    PutTile(oam, oam->charnum + tile_x + tile_y * 16, left + x * 8, top + y * 8);
  }
}

static void DrawPose(void) {
  for (int i = 0; i < 128; i++) oam_buf[i].y = kHidden;
  LinkOam_Main();
  NMI_PrepareSprites();
  memset(&s_picture, 0, sizeof(s_picture));
  int first = sort_sprites_offset_into_oam_buffer >> 2;
  uint8 x = (uint8)(link_x_coord - BG2HOFS_copy2), y = (uint8)(link_y_coord - BG2VOFS_copy2);
  for (int i = kEntries - 1; i >= 0; i--) PutEntry(first + i, x, y);
}

// Address of the picture, |kSide| squared: four bytes of color for each pixel, then one byte for each with
// the piece it shows. 0 for a pose that does not exist, before a game runs, and for a pose with a sword or bow he has not got.
EMSCRIPTEN_KEEPALIVE
int WasmGetHeroPose(int kind, int step) {
  uint8 module = main_module_index;
  if (kind < 0 || kind >= kPose_Kinds || step < 0 || (module != 7 && module != 9 && module != 11 && module != 14)) return 0;
  if (kind == kPose_Bow && !link_item_bow) return 0;
  if (kind == kPose_Charge && (link_sword_type == 0 || link_sword_type == 0xff)) return 0;
  if (s_ram_copy == NULL) s_ram_copy = (uint8 *)malloc(kRamBytes);
  if (s_ram_copy == NULL) return 0;
  uint8 player_slots[sizeof(g_oam_player)], hide_debug[sizeof(g_link_hide_debug)];
  memcpy(s_ram_copy, g_ram, kRamBytes);
  memcpy(player_slots, g_oam_player, sizeof(player_slots));
  memcpy(hide_debug, g_link_hide_debug, sizeof(hide_debug));
  s_sword = link_sword_type;
  OtherPlayers_Rest(true);
  SetPose(kind, step);
  DrawPose();
  OtherPlayers_Rest(false);
  memcpy(g_link_hide_debug, hide_debug, sizeof(hide_debug));
  memcpy(g_oam_player, player_slots, sizeof(player_slots));
  memcpy(g_ram, s_ram_copy, kRamBytes);
  return (int)(uintptr_t)&s_picture;
}
