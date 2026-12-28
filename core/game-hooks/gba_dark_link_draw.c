/* @layer core-game-hooks @kind native */
#include "gba_dark_link_internal.h"

#include <string.h>

#include "src/assets.h"
#include "src/misc.h"
#include "src/player_oam.h"

/**
 * The last boss is drawn as the player is: the cartridge's routine at 0x080A69FC calls the
 * player's own draw with the boss's place, facing, pose and frame.
 *
 * The same is done here. The player's fields are set to the boss's for the length of one call
 * of the engine's player draw, the pieces it wrote are taken out, and everything it touched is
 * put back. The pieces then go into the sprite's own place in the list, on the second sprite
 * page, where a copy of the tiles the frame needs is written, and in the first sprite colour
 * row, which holds the colours of the one of the four in the room (cartridge table 0x0817D6A0).
 */
enum {
  kLowRam = 0x2000,
  kCounters = 0xc00d,
  kCounterBytes = 10,
  kOamSlots = 128,
  kLinkPieces = 12,
  kUnwritten = 0x80,
  kHiddenY = 0xf0,
  kLinkTiles = 0x20,
  kSecondPage = 0x1000,
  kSecondPageFlag = 0x01,
  kPaletteBits = 0x0e,
  kBigPiece = 0x02,
  kFirstObjRow = 0x80,
  kPaletteBytes = 0x20,
  kDrawLift = 4,
  kHideDebugBytes = 6,
  kSwordButton = 0x80,
  kOnScreenMargin = 0x80,
  kOnScreenSpan = 0x200,
  kAboveWindow = 0xc0,
};

typedef struct PlayerDrawState {
  uint8 low_ram[kLowRam];
  uint8 counters[kCounterBytes];
  uint8 x_high[kOamSlots];
  uint8 player_slots[kOamSlots];
  uint8 hide_debug[kHideDebugBytes];
} PlayerDrawState;

static PlayerDrawState s_kept;
static bool s_drawing;
static uint8 s_pose, s_frame;

// The engine's player draw picks the pose from the player's state. While the boss is being
// drawn the pose and frame are the boss's own.
void GbaAlttp_LinkPose(uint8 *pose, uint8 *frame) {
  if (!s_drawing)
    return;
  *pose = s_pose;
  *frame = s_frame;
}

static void KeepPlayer(void) {
  memcpy(s_kept.low_ram, g_ram, kLowRam);
  memcpy(s_kept.counters, g_ram + kCounters, kCounterBytes);
  memcpy(s_kept.x_high, g_oam_x_high, kOamSlots);
  memcpy(s_kept.player_slots, g_oam_player, kOamSlots);
  memcpy(s_kept.hide_debug, g_link_hide_debug, kHideDebugBytes);
}

static void PutPlayerBack(void) {
  memcpy(g_ram, s_kept.low_ram, kLowRam);
  memcpy(g_ram + kCounters, s_kept.counters, kCounterBytes);
  memcpy(g_oam_x_high, s_kept.x_high, kOamSlots);
  memcpy(g_oam_player, s_kept.player_slots, kOamSlots);
  memcpy(g_link_hide_debug, s_kept.hide_debug, kHideDebugBytes);
}

static bool PoseHoldsSword(uint8 pose) {
  return pose == kDlPose_SwordOut || pose == kDlPose_Slash || pose == kDlPose_Spin ||
         pose == kDlPose_Leap;
}

static void PosePlayerAsBoss(int k) {
  link_x_coord = Sprite_GetX(k);
  link_y_coord = Sprite_GetY(k) - kDrawLift;
  link_z_coord = sign8(sprite_z[k]) ? 0 : sprite_z[k];
  link_direction_facing = dl_facing(k) << 1;
  link_is_on_lower_level = sprite_floor[k];
  button_mask_b_y = PoseHoldsSword(dl_pose(k)) ? kSwordButton : 0;
  submodule_index = 0;
  link_player_handler_state = 0;
  link_animation_steps = 0;
  link_force_hold_sword_up = link_is_bunny_mirror = draw_water_ripples_or_grass = 0;
  link_grabbing_wall = bitmask_of_dragstate = link_is_in_deep_water = 0;
  link_pose_for_item = player_unk1 = link_auxiliary_state = player_near_pit_state = 0;
  link_state_bits = link_unk_master_sword = link_item_in_hand = link_position_mode = 0;
  link_picking_throw_state = link_electrocute_on_touch = link_cape_mode = 0;
  link_visibility_status = countdown_for_blink = is_standing_in_doorway = 0;
  palette_swap_flag = 0;
}

static void CopyTiles(uint16 to, const uint8 *from, int bytes) {
  memcpy(&g_zenv.vram[to + kSecondPage], from, bytes);
}

// The uploads the engine does for the player's frame (NMI_DoUpdates), sent to the same
// characters of the second sprite page: body, sword and shield.
static void CopyFrameTiles(void) {
  const uint8 *sheet = kLinkGraphics - 0x8000;
  CopyTiles(0x4100, sheet + dma_source_addr_0, 0x40);
  CopyTiles(0x4120, sheet + dma_source_addr_1, 0x40);
  CopyTiles(0x4140, sheet + dma_source_addr_2, 0x20);
  CopyTiles(0x4000, sheet + dma_source_addr_3, 0x40);
  CopyTiles(0x4020, sheet + dma_source_addr_4, 0x40);
  CopyTiles(0x4040, sheet + dma_source_addr_5, 0x20);
  CopyTiles(0x4050, g_ram + dma_source_addr_6, 0x40);
  CopyTiles(0x4070, g_ram + dma_source_addr_7, 0x40);
  CopyTiles(0x4090, g_ram + dma_source_addr_8, 0x40);
  CopyTiles(0x4150, g_ram + dma_source_addr_11, 0x40);
  CopyTiles(0x4170, g_ram + dma_source_addr_12, 0x40);
  CopyTiles(0x4190, g_ram + dma_source_addr_13, 0x40);
}

// The one in the room keeps its colours while it spins out, though the count has moved on.
static void ShowColours(int k) {
  uint8 shown = dl_phase(k) - (dl_state(k) == kDl_Defeat ? 1 : 0);
  const uint8 *colours = GbaDarkLink_Tables() + kDlTab_Palettes +
                         (shown < kDarkLinkPhases ? shown : kDarkLinkLastPhase) * kPaletteBytes;
  if (memcmp(main_palette_buffer + kFirstObjRow, colours, kPaletteBytes) == 0)
    return;
  memcpy(main_palette_buffer + kFirstObjRow, colours, kPaletteBytes);
  memcpy(aux_palette_buffer + kFirstObjRow, colours, kPaletteBytes);
  flag_update_cgram_in_nmi = 1;
}

static void HidePiece(OamEnt *oam) {
  oam->y = kHiddenY;
  g_oam_y_high[oam - oam_buf] = kOamY_Stock;
  bytewise_extended_oam[oam - oam_buf] = 0;
}

static void PutPieces(const OamEnt *pieces, const uint8 *sizes, uint16 base_x, uint16 base_y) {
  OamEnt *oam = GetOamCurPtr();
  for (int i = 0; i < kLinkPieces; i++, oam++) {
    uint8 flags = pieces[i].flags;
    if ((sizes[i] & kUnwritten) || pieces[i].y == kHiddenY) {
      HidePiece(oam);
      continue;
    }
    int dx = (int8)(pieces[i].x - (uint8)base_x);
    int dy = (uint8)(pieces[i].y - (uint8)base_y + kAboveWindow) - kAboveWindow;
    if (!(flags & kSecondPageFlag) && pieces[i].charnum < kLinkTiles)
      flags = (flags & ~kPaletteBits) | kSecondPageFlag;
    SetOamHelper0(oam, base_x + dx, base_y + dy, pieces[i].charnum, flags, sizes[i] & kBigPiece);
  }
}

void GbaDarkLink_Draw(int k) {
  OamEnt pieces[kLinkPieces];
  uint8 sizes[kLinkPieces];
  uint16 base_x = Sprite_GetX(k) - BG2HOFS_copy2;
  uint16 base_y = Sprite_GetY(k) - kDrawLift - BG2VOFS_copy2;
  if ((uint16)(base_x + kOnScreenMargin) >= kOnScreenSpan ||
      (uint16)(base_y + kOnScreenMargin) >= kOnScreenSpan)
    return;
  ShowColours(k);
  KeepPlayer();
  PosePlayerAsBoss(k);
  memset(bytewise_extended_oam, kUnwritten, kOamSlots);
  s_pose = dl_pose(k);
  s_frame = dl_frame(k);
  s_drawing = true;
  LinkOam_Main();
  s_drawing = false;
  NMI_PrepareSprites();
  CopyFrameTiles();
  int first = sort_sprites_offset_into_oam_buffer >> 2;
  memcpy(pieces, &oam_buf[first], sizeof(pieces));
  memcpy(sizes, &bytewise_extended_oam[first], kLinkPieces);
  PutPlayerBack();
  PutPieces(pieces, sizes, base_x, base_y);
}
