/* @layer core-game-hooks @kind native */
// The border of two outdoor areas without a stop. The game's own crossing still does the whole change,
// so what it loads, resets and forgets stays its own. Two things are new. The player walks on real ground
// up to the border instead of being carried over the last 35 to 40 pixels, and the frames of the crossing
// run between two pictures.
#include "../game_hooks_internal.h"
#include "src/overworld.h"
#include "fluid_world.h"

enum { kGridCells = 256, kUnknownGround = 0xffff, kAreaPixels = 512, kCrossCap = 400,
       kFeetX = 8, kFeetY = 16, kStickPixels = 4, kFarTrigger = 484, kFarExtraX = 4, kSlopeFirst = 0x10, kSlopeEnd = 0x1c };

typedef struct {
  uint16 x, y;
  uint8 x_vel, y_vel, facing, direction, last_direction, running, speed, sword, sword_frames;
} FluidPose;

static bool s_on, s_crossing;
static uint16 s_ground[kGridCells * kGridCells];
static FluidPose s_pose;
static int s_frames;

static int AreaHeadNow(void) { return overworld_screen_index & 0x3f; }

static int AreaSizeNow(void) { return overworld_area_is_big ? 2 * kAreaPixels : kAreaPixels; }

static bool FluidOutdoors(void) {
  return s_on && main_module_index == MODULE_OVERWORLD && overworld_screen_index < 0x80;
}

// The side the feet have left the area by, as the game's direction bit, or 0. A few pixels have to be
// crossed before the area changes, so a player who stands on the line never flips between two.
static int SideLeft(void) {
  int left = kOverworld_OffsetBaseX[AreaHeadNow()], top = kOverworld_OffsetBaseY[AreaHeadNow()];
  int x = (int16)(link_x_coord + kFeetX) - left, y = (int16)(link_y_coord + kFeetY) - top;
  if (y < -kStickPixels) return 8;
  if (y >= AreaSizeNow() + kStickPixels) return 4;
  if (x < -kStickPixels) return 2;
  if (x >= AreaSizeNow() + kStickPixels) return 1;
  return 0;
}

static void KeepPose(void) {
  s_pose = (FluidPose){ .x = link_x_coord, .y = link_y_coord, .x_vel = link_x_vel, .y_vel = link_y_vel,
                        .facing = link_direction_facing, .direction = link_direction, .last_direction = link_direction_last,
                        .running = link_is_running, .speed = link_speed_setting, .sword = button_mask_b_y,
                        .sword_frames = button_b_frames };
}

// Stands the player on the line where the game's own test fires, walking over it.
static void StandOnTrigger(int side) {
  int left = kOverworld_OffsetBaseX[AreaHeadNow()], top = kOverworld_OffsetBaseY[AreaHeadNow()];
  int far = AreaSizeNow() - kAreaPixels + kFarTrigger;
  link_x_vel = link_y_vel = 0;
  if (side == 8) link_y_coord = top + 3, link_y_vel = (uint8)-1;
  if (side == 4) link_y_coord = top + far, link_y_vel = 1;
  if (side == 2) link_x_coord = left + 5, link_x_vel = (uint8)-1;
  if (side == 1) link_x_coord = left + far + kFarExtraX, link_x_vel = 1;
  link_direction = (uint8)side;
  current_area_of_player = (link_y_coord & 0x1e00) >> 5 | (link_x_coord & 0x1e00) >> 8;
}

bool GameHook_FluidBorder(void) {
  if (!FluidOutdoors()) return false;
  int side = SideLeft();
  if (side == 0) {
    if (BYTE(overworld_screen_trans_dir_bits2)) OverworldHandleMapScroll();
    Overworld_CheckSpecialSwitchArea();
    return true;
  }
  KeepPose();
  StandOnTrigger(side);
  s_crossing = true;
  return false;
}

uint8 GameHook_FluidTile(uint16 x, uint16 y, uint8 own) {
  if (!FluidOutdoors()) return own;
  int column = (x >> 1) & (kGridCells - 1), row = (y >> 4) & (kGridCells - 1);
  int left = kOverworld_OffsetBaseX[AreaHeadNow()] >> 4, top = kOverworld_OffsetBaseY[AreaHeadNow()] >> 4;
  int size = AreaSizeNow() >> 4;
  if (column >= left && column < left + size && row >= top && row < top + size) return own;
  uint16 found = s_ground[row * kGridCells + column];
  if (found == kUnknownGround) return own;
  uint16 word = GetMap16toMap8Table()[found * 4 + ((y & 8) >> 2) + (x & 1)];
  uint8 kind = GetMap8toTileAttr()[word & 0x1ff];
  return kind >= kSlopeFirst && kind < kSlopeEnd ? kind | ((word >> 14) & 1) : kind;
}

void GameHook_FluidView(int *left, int *right, int *top, int *bottom) {
  if (!FluidOutdoors()) return;
  *left = *right = g_oam_wide_budget;
  *top = *bottom = g_oam_tall_budget;
}

static void FinishCross(void) {
  for (s_frames = 0; submodule_index != 0 && s_frames < kCrossCap; s_frames++) ZeldaRunFrame(0);
  link_x_coord = s_pose.x, link_y_coord = s_pose.y;
  link_x_vel = s_pose.x_vel, link_y_vel = s_pose.y_vel;
  link_direction_facing = s_pose.facing, link_direction = s_pose.direction, link_direction_last = s_pose.last_direction;
  link_speed_setting = s_pose.speed;
  button_mask_b_y = s_pose.sword, button_b_frames = s_pose.sword_frames;
  s_crossing = false;
}

EMSCRIPTEN_KEEPALIVE
int WasmFluidSet(int on) {
  if (!(g_wanted_gate_words[0] & kFeatures0_DeveloperTools)) return 0;
  s_on = on != 0;
  s_crossing = false;
  memset(s_ground, 0xff, sizeof(s_ground));
  return 1;
}

// 256 x 256 map16 words, one world. The host writes the ground of every area it has prepared here.
EMSCRIPTEN_KEEPALIVE
int WasmFluidGroundBuffer(void) { return s_on ? (int)(uintptr_t)s_ground : 0; }

// One frame of the game. Returns 1 when a crossing is decided and waits for WasmFluidCross, so the host can
// keep the area being left first.
EMSCRIPTEN_KEEPALIVE
int WasmFluidFrame(int inputs) {
  if (!s_on) return -1;
  ZeldaRunFrame(inputs);
  // A blow holds the player in his area: the game's own test then sends him back a step and changes nothing.
  if (submodule_index == 0) s_crossing = false;
  return s_crossing ? 1 : 0;
}

EMSCRIPTEN_KEEPALIVE
int WasmFluidCross(void) {
  if (!s_on || !s_crossing) return 0;
  FinishCross();
  return s_frames;
}
