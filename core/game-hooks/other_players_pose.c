/* @layer core-game-hooks @kind native */
// How this player looks this frame, for the games of others: the finished OAM entries as distances from the
// player, where each streamed tile comes from, the gear, and the place in the world. The finished drawing
// goes out, not the state behind it, so the other side needs none of the pose logic.
//
// Read at two moments: the end of LinkOam_Main, for the entries and the camera, and the start of the NMI
// updates, for the tiles, because on some frames the game keeps the tiles of the frame before.
#include "game_hooks_internal.h"
#include "light_hidden.h"
#include "other_players.h"
#include "src/load_gfx.h"
#include "src/player.h"

extern uint8 g_link_hide_debug[6];

enum {
  kHideByExtendedBits = 4,  // g_link_hide_debug: the player is hidden through the extended OAM bits
  kSourceBase = 0x8000,     // the DMA sources of the player sheet count from here
  kSwordBase = 0x9000,
  kShieldBase = 0x9300,
  kShieldRow = 0xc0,
  kOutfits = 5,
  kGlovesColorIndex = 12,  // inside the fifteen colors of an outfit
  kFallingState = 3,
};

static bool s_open, s_drawn, s_rests;
static uint8 s_base_x, s_outfit, s_gloves;
static uint16 s_tiles[kPose_Tiles];
static PlayerPose s_pose;
static OwnPlayer s_own, s_next_own;
static uint8 s_packed[kPose_Bytes];

bool OtherPlayers_IsOpen(void) { return s_open; }
OwnPlayer OtherPlayers_Own(void) { return s_own; }
void OtherPlayers_Rest(bool on) { s_rests = on; }

void GameHook_PlayerDrawn(uint8 x) {
  LightHidden_Note();
  if (!s_open || s_rests) return;
  s_drawn = true;
  s_base_x = x;
  s_next_own = (OwnPlayer){.drawn = true, .camera_x = BG2HOFS_copy2, .camera_y = BG2VOFS_copy2, .x = link_x_coord, .y = link_y_coord, .slot = (uint8)(sort_sprites_offset_into_oam_buffer >> 2), .floor = link_is_on_lower_level};
}

static bool WearsOutfit(const uint16 *row, const uint16 *colors) {
  for (int i = 0; i < 15; i++)
    if (i != kGlovesColorIndex && row[i] != colors[i]) return false;
  return true;
}

// Finds which of the game's five outfits the shared row holds at rest, and whether the gloves color it. The
// row is the stock one with a custom sheet too, and a loaded state brings it along. While a warp has it flat
// white the last answer stands.
static void ReadOutfit(void) {
  const uint16 *row = aux_palette_buffer + (palette_swap_flag ? 0x81 : 0xf1);
  for (int outfit = 0; outfit < kOutfits; outfit++) {
    const uint16 *colors = kPalette_ArmorAndGloves + outfit * 15;
    if (!WearsOutfit(row, colors)) continue;
    uint16 hand = row[kGlovesColorIndex];
    s_outfit = (uint8)outfit;
    s_gloves = hand == colors[kGlovesColorIndex] ? 0 : hand == kGlovesColor[0] ? 1
                                                   : hand == kGlovesColor[1]   ? 2
                                                                               : 0;
    return;
  }
}

static void ReadGear(PlayerPose *pose) {
  ReadOutfit();
  pose->outfit = s_outfit;
  // A custom sheet's own bank takes the glove color from the item, whatever the shared row shows.
  pose->gloves = g_zenv.ppu->playerPalActive && link_item_gloves <= 2 ? link_item_gloves : s_gloves;
  pose->sword = link_sword_type > 4 ? 0 : link_sword_type;
  pose->shield = link_shield_type > 3 ? 0 : link_shield_type;
}

// Entry |i| of the player's twelve, when it shows on screen.
static bool EntryShown(int i) {
  if (oam_buf[s_next_own.slot + i].y == 0xf0) return false;
  int shadow = (int8)g_link_hide_debug[5];
  return !(g_link_hide_debug[0] & kHideByExtendedBits) || (shadow >= 0 && (i == shadow || i == shadow + 1));
}

// Shadow, grass and water ripples stay on the ground; every other piece rises with the player.
static bool LiesOnGround(uint8 tile) {
  return tile == 0x28 || tile == 0x38 || (tile >= 0x6c && tile <= 0x6f) || tile >= 0x7e;
}

// How far below the player entry |oam| lies. Its row is a byte that wraps at the edges of this screen, which
// says nothing on another one, so it is read as the row where such a piece can be: from a little above its
// place to far below it, since the shadow of somebody falling waits most of a screen down.
static int16 RowDistance(const OamEnt *oam) {
  enum { kReachAbove = 64 };
  int height = !LiesOnGround(oam->charnum) && link_z_coord < 0xf0 ? link_z_coord : 0;
  uint8 place = (uint8)(s_next_own.y - s_next_own.camera_y - height);
  return (int16)((uint8)(oam->y - place + kReachAbove) - kReachAbove - height);
}

static void ReadEntries(PlayerPose *pose) {
  pose->count = 0;
  for (int i = 0; i < kPose_Entries; i++) {
    if (!EntryShown(i)) continue;
    const OamEnt *oam = &oam_buf[s_next_own.slot + i];
    pose->entries[pose->count++] = (PoseEntry){
      .dx = (int8)(oam->x - s_base_x),
      .dy = RowDistance(oam),
      .tile = oam->charnum,
      .attr = oam->flags & 0xfe,
      .large = (bytewise_extended_oam[s_next_own.slot + i] >> 1) & 1,
    };
  }
}

// Some rooms with a see-through layer load the gear's colors after the swap, so they stay in row 5 while sword
// and shield are drawn from row 3, in the scene's colors.
static bool GearIsBare(void) {
  const uint16 *held = aux_palette_buffer + 0xdc;
  const uint16 *shield = kPalette_Shield + (link_shield_type ? link_shield_type - 1 : 0) * 4;
  return palette_swap_flag && memcmp(held, shield, 4 * sizeof(uint16)) == 0;
}

static uint8 ReadFlags(const PlayerPose *pose) {
  uint8 module = main_module_index;
  uint8 flags = pose->count != 0 ? kPoseFlag_Drawn : 0;
  if (player_is_indoors) flags |= kPoseFlag_Indoors;
  if ((module == 7 || module == 9 || module == 11) && submodule_index == 0) flags |= kPoseFlag_Firm;
  if (module == 14) flags |= kPoseFlag_Busy;
  if (palette_swap_flag) flags |= kPoseFlag_Swapped;
  if (player_near_pit_state == kFallingState) flags |= kPoseFlag_InFront;
  if (GearIsBare()) flags |= kPoseFlag_BareGear;
  return flags;
}

// The game keeps one shield source outside its store, in poses that show no shield.
static uint16 ShieldSource(void) {
  uint16 at = (uint16)(dma_source_addr_7 - kShieldBase);
  return at < kShieldRow ? at : 0;
}

static void ReadTiles(void) {
  const uint16 now[kPose_Tiles] = {
    (uint16)(dma_source_addr_3 - kSourceBase), (uint16)(dma_source_addr_4 - kSourceBase),
    (uint16)(dma_source_addr_5 - kSourceBase), (uint16)(dma_source_addr_2 - kSourceBase),
    (uint16)(dma_source_addr_6 - kSwordBase), ShieldSource(),
    dma_source_addr_8, dma_source_addr_13};
  memcpy(s_tiles, now, sizeof(s_tiles));
}

void GameHook_PlayerUploaded(bool tiles) {
  if (!s_open) return;
  if (tiles) ReadTiles();
  PlayerPose pose = {.version = kPose_Version, .module = main_module_index, .submodule = submodule_index, .room = dungeon_room_index, .area = overworld_screen_index, .entrance = which_entrance, .x = link_x_coord, .y = link_y_coord, .z = link_z_coord, .floor = link_is_on_lower_level & 3, .facing = link_direction_facing, .palace = (uint8)cur_palace_index_x2};
  if (s_drawn) {
    pose.x = s_next_own.x;
    pose.y = s_next_own.y;
    ReadEntries(&pose);
  }
  pose.flags = ReadFlags(&pose);
  ReadGear(&pose);
  memcpy(pose.tiles, s_tiles, sizeof(s_tiles));
  s_pose = pose;
  if (s_drawn) s_own = s_next_own;
  s_own.drawn = s_drawn;
  s_drawn = false;
}

// Opens or closes the whole feature: off, nothing is read, and other players are neither kept nor drawn.
EMSCRIPTEN_KEEPALIVE
void WasmSetPlayTogether(int on) {
  s_open = on != 0;
  if (s_open) ReadTiles();
  s_drawn = false;
  memset(&s_own, 0, sizeof(s_own));
  memset(&s_pose, 0, sizeof(s_pose));
  if (!s_open) OtherPlayers_Clear();
}

// Address of this player's packed pose (kPose_Bytes, see other_players.h), or 0 while the feature is off or
// before the first frame.
EMSCRIPTEN_KEEPALIVE
int WasmGetPlayerPose(void) {
  if (!s_open || s_pose.version != kPose_Version) return 0;
  Pose_Pack(&s_pose, s_packed);
  return (int)(uintptr_t)s_packed;
}
