/* @layer core-game-hooks @kind native */
// Whether the player is drawn, and how. A sleeping copy never shows him: he stands in the true one. In the air
// the bird's own drawing takes his place. On the stairs he is drawn from what a hidden change left behind.
#include "../game_hooks_internal.h"
#include "src/misc.h"
#include "src/player_oam.h"
#include "src/sprite.h"
#include "fluid_state.h"

enum { kPoseStart = 0x20,
       kOamBuffer = 0x800,
       kOamBytes = 0x220,
       kOamSlots = 128,
       kOwnSlots = 12,
       kHiddenRow = 0xf0 };  // where he stands, how he turns, what his arms and legs do

static bool s_hidden, s_posing;

void Fluid_HidePlayer(bool hidden) { s_hidden = hidden; }

bool GameHook_FluidHidesPlayer(void) { return !s_posing && (s_hidden || Fluid_IsSleeping() || Fluid_IsInWall()); }

// The game camera stops at the border while the view follows the player. Reconstruct each piece relative
// to his signed camera row before the view shift. At -16 the low byte is also the hidden-entry sentinel.
void Fluid_PlayerRows(bool hidden, int count) {
  if (!Tall_Active() || !Fluid_OutdoorsInPlay()) return;
  const int base = (int16)(link_y_coord - BG2VOFS_copy2), first = sort_sprites_offset_into_oam_buffer >> 2;
  for (int slot = first; slot < first + count; slot++) {
    OamEnt *entry = &oam_buf[slot];
    if (entry->y == 0xf0 && (hidden || !g_oam_player[slot])) {
      g_oam_y_high[slot] = kOamY_Stock;
      continue;
    }
    OamSetY(entry, (uint16)(base + (int8)(entry->y - (uint8)base)));
  }
}

void Fluid_KeepPose(FluidPose *pose) {
  memcpy(pose->bytes, &g_ram[kPoseStart], kFluid_PoseBytes);
  pose->floor = link_is_on_lower_level;
}

static void TakePose(const FluidPose *pose) {
  memcpy(&g_ram[kPoseStart], pose->bytes, kFluid_PoseBytes);
  link_is_on_lower_level = pose->floor;
}

void Fluid_DrawPose(const FluidPose *pose) {
  FluidPose own;
  Fluid_KeepPose(&own);
  TakePose(pose);
  s_posing = true;
  LinkOam_Main();
  s_posing = false;
  TakePose(&own);
}

// The hidden frames ended with him where the game's own slide would have led him, and the drawing list says so.
static void HandOverList(void) { memcpy(g_zenv.ppu->oam, &g_ram[kOamBuffer], kOamBytes); }

void Fluid_RedrawPlayer(void) {
  LinkOam_Main();
  NMI_PrepareSprites();
  HandOverList();
}

void Fluid_RemovePlayer(void) {
  const int first = sort_sprites_offset_into_oam_buffer >> 2;
  for (int slot = 0; slot < kOamSlots; slot++)
    if (g_oam_player[slot] || (slot >= first && slot < first + kOwnSlots)) oam_buf[slot].y = kHiddenRow, g_oam_y_high[slot] = kOamY_Stock;
  HandOverList();
}
