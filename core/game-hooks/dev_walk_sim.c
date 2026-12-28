/* @layer core-game-hooks @kind native */
#include "game_hooks_internal.h"
#include "dev_teleport.h"
#include "dev_walk.h"
#include "src/player.h"
#include "src/overworld.h"
#include "src/tile_detect.h"
#include <stdlib.h>

enum { kRamBytes = 0x20000, kStepCap = 40, kHopCap = 260, kLedgePatience = 26, kSwimPatience = 64, kStillLimit = 3, kSnapPx = 2, kEdgeRoomLeft = 8, kEdgeRoomRight = 489, kEdgeRoomTop = 4, kEdgeRoomBottom = 476 };

enum { kIntoSpecial = 23, kOutOfSpecial = 36 };

static uint8 *g_base;
static bool g_dirty;
static const uint8 kPads[4] = {8, 4, 2, 1};
static const int8 kProbeX[3] = {0, 8, 15};
static const int8 kProbeY[3] = {8, 16, 23};
static const int kRoomStep[4] = {-16, 16, -1, 1};

bool DevWalkSim_Open(void) {
  if (!g_base) g_base = malloc(kRamBytes);
  if (!g_base) return false;
  memcpy(g_base, g_ram, kRamBytes);
  g_dirty = false;
  return true;
}

static void Rewind(void) {
  if (g_dirty) memcpy(g_ram, g_base, kRamBytes);
  g_dirty = false;
}

void DevWalkSim_Close(void) {
  memcpy(g_ram, g_base, kRamBytes);
  g_dirty = false;
}

static bool IsAfloat(void) {
  return link_player_handler_state == kPlayerState_Swimming;
}

DevWalkSpot DevWalkSim_Here(void) {
  DevWalkSpot spot = {link_x_coord, link_y_coord, link_is_on_lower_level, is_standing_in_doorway, IsAfloat(), 0};
  return spot;
}

static int ProbedCell(void) {
  if (R14 & 0x10) return kDevWalkCell_Doorway;
  if (R12) return kDevWalkCell_Slope;
  if (R14 & 1) return kDevWalkCell_Wall;
  if (tiledetect_pit_tile) return kDevWalkCell_Pit;
  if (tiledetect_vertical_ledge | detection_of_ledge_tiles_horiz_uphoriz | tiledetect_ledges_down_leftright)
    return kDevWalkCell_Ledge;
  if (tiledetect_deepwater) return link_item_flippers ? kDevWalkCell_Swim : kDevWalkCell_DeepWater;
  if (tiledetect_thick_grass & 0xf0) return kDevWalkCell_Trigger;
  return tiledetect_stair_tile | tiledetect_inroom_staircase ? kDevWalkCell_Stairs : kDevWalkCell_Free;
}

int DevWalkSim_CellAt(uint16 x, uint16 y, int layer) {
  Rewind();
  uint8 was_layer = link_is_on_lower_level;
  link_is_on_lower_level = (uint8)layer;
  TileDetect_ResetState();
  for (int j = 0; j < 3; j++) {
    for (int i = 0; i < 3; i++)
      TileDetection_Execute((uint16)((x + kProbeX[i]) & tilemap_location_calc_mask) >> 3, (uint16)((y + kProbeY[j]) & tilemap_location_calc_mask), 1);
  }
  link_is_on_lower_level = was_layer;
  return ProbedCell();
}

static bool IsGroundState(uint8 state) {
  return state == kPlayerState_Ground || state == kPlayerState_PermaBunny || state == kPlayerState_TempBunny;
}

static void PutLink(const DevWalkSpot *spot) {
  main_module_index = player_is_indoors ? MODULE_DUNGEON : MODULE_OVERWORLD;
  submodule_index = subsubmodule_index = 0;
  link_x_coord = link_x_coord_prev = spot->x;
  link_y_coord = link_y_coord_prev = spot->y;
  link_x_coord_safe_return_lo = (uint8)spot->x;
  link_x_coord_safe_return_hi = spot->x >> 8;
  link_y_coord_safe_return_lo = (uint8)spot->y;
  link_y_coord_safe_return_hi = spot->y >> 8;
  link_is_on_lower_level = link_is_on_lower_level_mirror = spot->layer;
  is_standing_in_doorway = spot->doorway;
  link_is_in_deep_water = spot->swims;
  link_quadrant_x = (spot->x >> 8) & 1;
  link_quadrant_y = (spot->y >> 7) & 2;
  if (spot->swims) {
    link_player_handler_state = kPlayerState_Swimming;
    Link_ResetSwimmingState();
  } else if (!IsGroundState(link_player_handler_state)) {
    link_player_handler_state = kPlayerState_Ground;
  }
  link_direction = link_direction_last = link_x_vel = link_y_vel = 0;
  link_subpixel_x = link_subpixel_y = link_state_bits = link_grabbing_wall = link_speed_setting = 0;
  link_auxiliary_state = link_incapacitated_timer = link_is_running = link_item_in_hand = link_position_mode = 0;
  link_cant_change_direction = button_mask_b_y = link_moving_against_diag_tile = about_to_jump_off_ledge = 0;
  force_move_any_direction = 0;
  flag_is_link_immobilized = player_near_pit_state = 0;
  link_timer_push_get_tired = 32;
  link_timer_jump_ledge = 19;
}

static void RunLink(uint8 pad) {
  joypad1H_last = joypad1H_last2 = pad;
  joypad1L_last = joypad1L_last2 = filtered_joypad_H = filtered_joypad_L = 0;
  link_give_damage = 0;
  link_disable_sprite_damage = 1;
  frame_counter++;
  Link_Main();
  if (player_is_indoors && !submodule_index) Dungeon_DetectStaircase();
}

static bool IsSettled(void) {
  return (IsAfloat() || IsGroundState(link_player_handler_state)) && !link_auxiliary_state && !link_incapacitated_timer;
}

static int Landed(const DevWalkSpot *from, DevWalkSpot *to, int kind) {
  *to = DevWalkSim_Here();
  bool same = to->x == from->x && to->y == from->y && to->layer == from->layer;
  return same || player_near_pit_state ? kDevWalk_None : kind;
}

static bool IsAtRoomEdge(int dir) {
  uint16 along = (dir < 2 ? link_y_coord : link_x_coord) & 0x1ff;
  static const uint16 kNear[4] = {kEdgeRoomTop, 0, kEdgeRoomLeft, 0};
  static const uint16 kFar[4] = {0xffff, kEdgeRoomBottom, 0xffff, kEdgeRoomRight};
  return along < kNear[dir] || along >= kFar[dir];
}

uint16 DevWalkSim_Goal(const DevWalkSpot *from, int dir) {
  uint16 at = dir < 2 ? from->y : from->x;
  return ((at + 4) & ~7) + (dir & 1 ? 8 : -8);
}

static void SnapTo(DevWalkSpot *to, const DevWalkSpot *from, int dir, uint16 goal) {
  uint16 *along = dir < 2 ? &to->y : &to->x;
  uint16 *across = dir < 2 ? &to->x : &to->y;
  uint16 lane = dir < 2 ? from->x : from->y;
  if (abs((int16)(*along - goal)) <= kSnapPx) *along = goal;
  if (abs((int16)(*across - lane)) <= kSnapPx) *across = lane;
}

bool DevWalkSim_IsSpecialTile(uint16 x, uint16 y) {
  static const uint16 kTiles[5] = {0x105, 0x1e4, 0xad, 0xb9, 0x17c};
  uint16 screen = overworld_screen_index;
  if (screen != 0 && screen != 0x0f && screen != 0x2d && screen < 0x80) return false;
  uint16 was_x = link_x_coord, was_y = link_y_coord;
  link_x_coord = x;
  link_y_coord = y;
  uint16 tile = Overworld_GetMap16OfLink_Mult8()[0] & 0x1ff;
  link_x_coord = was_x;
  link_y_coord = was_y;
  for (int i = 0; i < 5; i++)
    if (kTiles[i] == tile) return true;
  return false;
}

static int SpecialAreaAhead(void) {
  Overworld_CheckSpecialSwitchArea();
  if (submodule_index == kIntoSpecial) return dungeon_room_index;
  if (overworld_screen_index < 0x80) return -1;
  BYTE(overworld_screen_trans_dir_bits2) = 0;
  ScrollAndCheckForSOWExit();
  return submodule_index == kOutOfSpecial ? kDevWalkBack : -1;
}

static int Patience(const DevWalkSpot *from) {
  if (from->swims) return kSwimPatience;
  return link_timer_jump_ledge < 19 ? kLedgePatience : kStillLimit;
}

static int Walked(const DevWalkSpot *from, int dir, DevWalkSpot *to) {
  uint8 module = main_module_index;
  uint16 goal = DevWalkSim_Goal(from, dir);
  bool hops = false;
  int still = 0;
  for (int i = 0; i < (hops || from->swims ? kHopCap : kStepCap); i++) {
    uint16 was_x = link_x_coord, was_y = link_y_coord;
    RunLink(hops ? 0 : kPads[dir]);
    if (main_module_index != module) return main_module_index == MODULE_SPOTLIGHT_CLOSE ? kDevWalk_Leave : kDevWalk_Other;
    if (submodule_index) {
      int kind = DevWalkPass_Take(dir, to);
      return kind < kDevWalk_Room ? Landed(from, to, kind) : kind;
    }
    if (link_player_handler_state == kPlayerState_FallingIntoHole) {
      *to = DevWalkSim_Here();
      to->fell = 1;
      return kDevWalk_Pit;
    }
    int special = player_is_indoors ? -1 : SpecialAreaAhead();
    if (special >= 0) {
      to->x = special;
      return kDevWalk_Room;
    }
    if (!IsSettled()) {
      hops = true;
      continue;
    }
    if (hops) return Landed(from, to, kDevWalk_Hop);
    if (player_is_indoors && !is_standing_in_doorway && IsAtRoomEdge(dir) && (link_x_vel | link_y_vel)) {
      to->x = dungeon_room_index + kRoomStep[dir];
      return kDevWalk_Room;
    }
    int16 left = (int16)((dir < 2 ? link_y_coord : link_x_coord) - goal) * (dir & 1 ? -1 : 1);
    if (left <= 0) {
      int kind = Landed(from, to, kDevWalk_Step);
      SnapTo(to, from, dir, goal);
      return kind;
    }
    still = link_x_coord == was_x && link_y_coord == was_y ? still + 1 : 0;
    if (still >= Patience(from)) return kDevWalk_None;
  }
  return kDevWalk_None;
}

int DevWalkSim_Edge(const DevWalkSpot *from, int dir, DevWalkSpot *to) {
  Rewind();
  PutLink(from);
  int kind = Walked(from, dir, to);
  g_dirty = true;
  return kind;
}
