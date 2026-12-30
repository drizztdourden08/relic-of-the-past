/* @layer core-game-hooks @kind native */
// Moves Link inside the area that is loaded and leaves him standing, for the developer
// teleport. The move reuses the game's recovery from a fall into water, the one routine
// that carries Link to a remembered spot and restores a normal state around him:
//   outdoors, submodule 0x2A slides him 2 pixels a frame toward the spot while the camera
//   and the tile stripes follow as they do when he walks, then RecoverPositionAfterDrowning
//   settles him; indoors the room is already whole in the tilemap, so the quadrant and
//   the camera limits follow the move as they do when he walks, the scroll is set for
//   the spot and the same routine settles him.
// After it: no carried item, no dash, no swim state, no blink, and the bunny state the
// world and the Moon Pearl call for.
#include "game_hooks_internal.h"
#include "dev_teleport.h"
#include "src/player.h"
#include "src/sprite.h"
#include "src/ancilla.h"
#include "src/load_gfx.h"

enum { kSlideCap = 700,
       kSubmoduleSlide = 0x2A,
       kSpriteStateCarried = 10,
       kSavedRooms = 0x128 };

// Bunny exactly when the dark world lacks the Moon Pearl; any other bunny state is a leftover.
void DevTeleport_ApplyWorld(void) {
  if (savegame_is_darkworld && !link_item_moon_pearl) {
    link_is_bunny = link_is_bunny_mirror = 1;
    link_player_handler_state = kPlayerState_PermaBunny;
    LoadGearPalettes_bunny();
  } else if (link_is_bunny | link_is_bunny_mirror) {
    ForceNonbunnyStatus();
    LoadActualGearPalettes();
  }
}

// What the game stores when Link walks out of a room: the room's flags and the key count.
void DevTeleport_LeaveRoom(void) {
  if (!player_is_indoors) return;
  if (dungeon_room_index < kSavedRooms) Dungeon_FlagRoomData_Quadrants();
  SaveDungeonKeys();
}

static int SlideOutdoors(int ax, int ay) {
  link_x_coord_cached = (uint16)ax;
  link_y_coord_cached = (uint16)ay;
  if (link_x_coord == (uint16)ax && link_y_coord == (uint16)ay) return kDevTp_Ok;
  submodule_index = kSubmoduleSlide;
  subsubmodule_index = 0;
  link_disable_sprite_damage = 1;
  for (int i = 0; i < kSlideCap && subsubmodule_index == 0; i++) {
    ZeldaRunFrame(0);
    DevTeleport_CountFrame();
  }
  if (subsubmodule_index != 0) return kDevTp_Ok;
  submodule_index = 0;
  link_disable_sprite_damage = 0;
  return kDevTp_LoadTimedOut;
}

// The quadrant and the camera limits come from the entrance or the room transition that
// brought Link in, and a one-screen room does not follow the room's geometry. So they are
// moved the way walking moves them (ApplyLinksMovementToCamera): one step when the high
// byte of a coordinate changes. A move that changes nothing leaves the camera alone.
// Camera rest position: Link sits 120 pixels from the left edge and 109 from the top, and
// the scroll thresholds follow the scroll one for one (Dungeon_HandleCamera).
static void MoveIndoors(int ax, int ay, int layer) {
  int px = (ax >> 8) - (link_x_coord >> 8), py = (ay >> 8) - (link_y_coord >> 8);
  bool moved = link_x_coord != (uint16)ax || link_y_coord != (uint16)ay;
  if (px) (px > 0 ? AdjustQuadrantAndCamera_right : AdjustQuadrantAndCamera_left)();
  if (py) (py > 0 ? AdjustQuadrantAndCamera_down : AdjustQuadrantAndCamera_up)();
  if (px || py) Dungeon_AdjustForRoomLayout();
  link_x_coord = (uint16)ax;
  link_y_coord = (uint16)ay;
  if (layer >= 0) link_is_on_lower_level = link_is_on_lower_level_mirror = (uint8)layer;
  if (!moved) return;
  int fx = quadrant_fullsize_x >> 1, fy = quadrant_fullsize_y >> 1;
  int sx = clampi(ax - 120, room_bounds_x.v[fx], room_bounds_x.v[fx + 2]);
  int sy = clampi(ay - 109, room_bounds_y.v[fy], room_bounds_y.v[fy + 2]);
  BG2HOFS_copy2 = (uint16)sx;
  BG2VOFS_copy2 = (uint16)sy;
  MirrorBg1Bg2Offs();
  camera_x_coord_scroll_low = (sx & 0x1ff) + 127;
  camera_x_coord_scroll_hi = camera_x_coord_scroll_low + 2;
  camera_y_coord_scroll_low = (sy & 0x1ff) + 120;
  camera_y_coord_scroll_hi = camera_y_coord_scroll_low + 2;
  is_standing_in_doorway = 0;
}

static void Settle(void) {
  Link_CancelDash();
  Ancilla_TerminateSelectInteractives(0);
  Link_ForceUnequipCape_quietly();
  Link_ResetProperties_B();
  Link_ResetProperties_C();
  for (int k = 0; k < 16; k++)
    if (sprite_state[k] == kSpriteStateCarried) sprite_state[k] = 0;
  link_state_bits = 0;
  link_picking_throw_state = 0;
  link_grabbing_wall = 0;
  link_auxiliary_state = 0;
  link_incapacitated_timer = 0;
  link_cant_change_direction = 0;
  link_speed_setting = 0;
  flag_is_link_immobilized = 0;
  link_x_vel = link_y_vel = 0;
  link_actual_vel_x = link_actual_vel_y = 0;
  countdown_for_blink = 0;
  hud_floor_changed_timer = 0;
  sound_effect_2 = 0;
}

// Puts Link at (rx, ry), pixels from the area's top-left corner, facing |facing| (0 up,
// 1 down, 2 left, 3 right, -1 unchanged). A negative coordinate keeps the spot the loader
// left him on, moved to the nearest valid position. An explicit position is checked unless
// kDevTpFlag_Force is set; a refused one is reported and Link is not moved. Outdoors the
// area's sprites are loaded again only when Link moved.
int DevTeleport_Place(int rx, int ry, int facing, int flags) {
  DevArea a = DevTeleport_Area();
  int layer = DevTeleport_LayerOf(flags);
  bool keep = rx < 0 || ry < 0;
  if (keep) {
    rx = (int16)(link_x_coord - a.ox);
    ry = (int16)(link_y_coord - a.oy);
  }
  if (keep || !(flags & kDevTpFlag_Force)) {
    int sx, sy;
    int reason = DevTeleport_Validate(rx, ry, layer, &sx, &sy);
    if (reason != kDevTpReason_None && !keep) {
      DevTeleport_NoteRefusal(reason, sx, sy);
      return kDevTp_InvalidPosition;
    }
    if (reason != kDevTpReason_None && sx >= 0) rx = sx, ry = sy;
  }
  bool moved = link_x_coord != (uint16)(a.ox + rx) || link_y_coord != (uint16)(a.oy + ry);
  if (player_is_indoors) {
    MoveIndoors(a.ox + rx, a.oy + ry, layer);
  } else {
    int code = SlideOutdoors(a.ox + rx, a.oy + ry);
    if (code != kDevTp_Ok) return code;
  }
  if (facing >= 0) link_direction_facing = (uint8)(facing << 1);
  CacheCameraProperties();
  RecoverPositionAfterDrowning();
  Settle();
  if (moved && !player_is_indoors && !(flags & kDevTpFlag_KeepSprites)) {
    Sprite_ReloadAll_Overworld();
    if (!(overworld_screen_index & 0x40)) Sprite_InitializeMirrorPortal();
  }
  return kDevTp_Ok;
}

// Place, and when the position is refused still leave Link settled on the loader's spot,
// so a failed teleport never leaves him half arrived. The refusal and its suggestion stay
// in the result.
int DevTeleport_PlaceOrSettle(int rx, int ry, int facing, int flags) {
  int code = DevTeleport_Place(rx, ry, facing, flags);
  if (code != kDevTp_InvalidPosition) return code;
  int settled = DevTeleport_Place(-1, -1, facing, flags);
  return settled == kDevTp_Ok ? kDevTp_InvalidPosition : settled;
}

// Moves Link on the screen he is on. Same arguments and codes as the teleports.
EMSCRIPTEN_KEEPALIVE
int WasmDevPlaceLink(int x, int y, int facing, int flags) {
  if (!DevTeleport_Gate()) return kDevTp_GateClosed;
  int state = DevTeleport_Begin();
  if (state != kDevTp_Ok) return DevTeleport_Report(state);
  if (facing > 3) return DevTeleport_Report(kDevTp_BadArgument);
  return DevTeleport_Report(DevTeleport_Place(x, y, facing, flags));
}
