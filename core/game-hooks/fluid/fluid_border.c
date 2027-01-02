/* @layer core-game-hooks @kind native */
// The border of two outdoor areas. The player walks on real ground up to it instead of being carried over the last
// 35 to 40 pixels. The ground past it comes from the host, which has every area prepared.
#include "../game_hooks_internal.h"
#include "src/overworld.h"
#include "fluid_state.h"

enum { kGridCells = 256, kUnknownGround = 0xffff, kStickPixels = 4, kStrange = 64, kFarTrigger = 484, kFarExtraX = 4, kSlopeFirst = 0x10, kSlopeEnd = 0x1c };

typedef struct {
  uint16 x, y;
  uint8 x_vel, y_vel, facing, direction, last_direction, running, speed, sword, sword_frames, handler;
  uint8 dash_wait, dash_speed, dash_side, keeps_facing;
  uint8 held_high, held_low, held_high_before, held_low_before;
} BorderPose;

static bool s_crossing;
static uint16 s_ground[kGridCells * kGridCells];
static BorderPose s_pose;

// The side the feet have left the area by, as the game's direction bit, or 0. A few pixels have to be crossed
// before the area changes, so a player who stands on the line never flips between two.
// Nobody walks further than a step past the line. Farther out he was put there, and the game's scroll would never
// find an end from such a spot.
static int SideLeft(void) {
  FluidRect a = Fluid_AreaRect(Fluid_AreaNow());
  int x = (int16)(link_x_coord + kFluid_FeetX) - a.x, y = (int16)(link_y_coord + kFluid_FeetY) - a.y;
  if (x < -kStrange || y < -kStrange || x >= a.w + kStrange || y >= a.h + kStrange) return 0;
  if (y < -kStickPixels) return 8;
  if (y >= a.h + kStickPixels) return 4;
  if (x < -kStickPixels) return 2;
  if (x >= a.w + kStickPixels) return 1;
  return 0;
}

static void KeepPose(void) {
  s_pose = (BorderPose){ .x = link_x_coord, .y = link_y_coord, .x_vel = link_x_vel, .y_vel = link_y_vel,
                        .facing = link_direction_facing, .direction = link_direction, .last_direction = link_direction_last,
                        .running = link_is_running, .speed = link_speed_setting, .sword = button_mask_b_y,
                        .sword_frames = button_b_frames, .handler = link_player_handler_state,
                        .dash_wait = link_countdown_for_dash, .dash_speed = link_dash_ctr,
                        .dash_side = link_some_direction_bits, .keeps_facing = link_cant_change_direction,
                        .held_high = joypad1H_last, .held_low = joypad1L_last,
                        .held_high_before = joypad1H_last2, .held_low_before = joypad1L_last2 };
}

// The hidden frames run without a button. A button that is still held must not count as let go or pressed anew.
static void RestoreHeld(void) {
  joypad1H_last = s_pose.held_high, joypad1L_last = s_pose.held_low;
  joypad1H_last2 = s_pose.held_high_before, joypad1L_last2 = s_pose.held_low_before;
}

static void RestoreDash(void) {
  link_is_running = s_pose.running, link_player_handler_state = s_pose.handler;
  link_countdown_for_dash = s_pose.dash_wait, link_dash_ctr = s_pose.dash_speed;
  link_some_direction_bits = s_pose.dash_side, link_cant_change_direction = s_pose.keeps_facing;
}

static void RestorePose(void) {
  RestoreHeld();
  link_x_coord = link_x_coord_prev = s_pose.x, link_y_coord = link_y_coord_prev = s_pose.y;
  link_x_vel = s_pose.x_vel, link_y_vel = s_pose.y_vel;
  link_direction_facing = s_pose.facing, link_direction = s_pose.direction, link_direction_last = s_pose.last_direction;
  link_speed_setting = s_pose.speed;
  if (s_pose.running) RestoreDash();
  button_mask_b_y = s_pose.sword, button_b_frames = s_pose.sword_frames;
}

static uint16 InAreaOf(uint16 at, int feet) {
  const uint16 start = (uint16)(at + feet) & ~(kFluid_AreaPixels - 1);
  return at < start ? start : at;
}

// Stands the player on the line where the game's own test fires, walking over it.
static void StandOnTrigger(int side) {
  // The game asks his head which area comes next, and we ask his feet. At a corner the two can stand in different ones.
  link_x_coord = InAreaOf(link_x_coord, kFluid_FeetX), link_y_coord = InAreaOf(link_y_coord, kFluid_FeetY);
  FluidRect a = Fluid_AreaRect(Fluid_AreaNow());
  int far = a.w - kFluid_AreaPixels + kFarTrigger;
  link_x_vel = link_y_vel = 0;
  if (side == 8) link_y_coord = a.y + 3, link_y_vel = (uint8)-1;
  if (side == 4) link_y_coord = a.y + far, link_y_vel = 1;
  if (side == 2) link_x_coord = a.x + 5, link_x_vel = (uint8)-1;
  if (side == 1) link_x_coord = a.x + far + kFarExtraX, link_x_vel = 1;
  link_direction = (uint8)side;
  current_area_of_player = (link_y_coord & 0x1e00) >> 5 | (link_x_coord & 0x1e00) >> 8;
}

bool GameHook_FluidBorder(void) {
  if (!Fluid_OutdoorsInPlay() || Fluid_IsSleeping()) return false;
  int side = SideLeft();
  if (side == 0) {
    if (BYTE(overworld_screen_trans_dir_bits2)) OverworldHandleMapScroll();
    Overworld_CheckSpecialSwitchArea();
    return true;
  }
  int next = Fluid_AreaAt((int16)(link_x_coord + kFluid_FeetX), (int16)(link_y_coord + kFluid_FeetY));
  // Past the rim of the map lies no area. The game would scroll to the far side of the world and never stop.
  if (next < 0) {
    link_x_coord = link_x_coord_prev, link_y_coord = link_y_coord_prev;
    return true;
  }
  if (Fluid_BorderIsOpen(Fluid_AreaNow(), next)) {
    Fluid_NoteLeaving(overworld_screen_index);
    Fluid_AskHostToKeep(overworld_screen_index);
    KeepPose();
    s_crossing = true;
  }
  StandOnTrigger(side);
  return false;
}

// At the woods the mosaic scroll normally carries the player over a strip
// of impassable canopy. Join the walkable 8px cells of its reciprocal
// entrances, so stopping, turning, running and collision use the normal walk.
static bool WoodsTunnelGround(uint16 column, uint16 y) {
  if (savegame_is_darkworld) return false;
  if (y >= 1008 && y < 1040)
    return (column >= 11 && column < 13) || (column >= 47 && column < 49) || (column >= 113 && column < 115);
  return column >= 125 && column < 130 && y >= 120 && y < 184;
}

uint8 GameHook_FluidTile(uint16 x, uint16 y, uint8 own) {
  if (!Fluid_OutdoorsInPlay()) return own;
  if (WoodsTunnelGround(x, y)) return 0;
  int column = (x >> 1) & (kGridCells - 1), row = (y >> 4) & (kGridCells - 1);
  FluidRect a = Fluid_AreaRect(Fluid_AreaNow());
  if (column >= a.x >> 4 && column < (a.x + a.w) >> 4 && row >= a.y >> 4 && row < (a.y + a.h) >> 4) return own;
  uint16 found = s_ground[row * kGridCells + column];
  if (found == kUnknownGround) return own;
  uint16 word = GetMap16toMap8Table()[found * 4 + ((y & 8) >> 2) + (x & 1)];
  uint8 kind = GetMap8toTileAttr()[word & 0x1ff];
  return kind >= kSlopeFirst && kind < kSlopeEnd ? kind | ((word >> 14) & 1) : kind;
}

// A blow holds the player in his area: the game's own test then sends him back a step and changes nothing.
bool Fluid_BorderBegins(void) {
  if (submodule_index == 0) s_crossing = false;
  return s_crossing;
}

// He goes on as he came, on the spot where he left the old area.
void Fluid_BorderCrossed(void) {
  s_crossing = false;
  RestorePose();
}

void Fluid_BorderForget(void) {
  s_crossing = false;
  memset(s_ground, 0xff, sizeof(s_ground));
}

// 256 x 256 map16 words, one world. The host writes the ground of every area it has prepared here.
EMSCRIPTEN_KEEPALIVE
int WasmFluidGroundBuffer(void) { return (int)(uintptr_t)s_ground; }
