/* @layer core-game-hooks @kind native */
// Nothing hurts or moves the player (kOpenWorld_NoHarm), and no fall ends in the last room
// (kOpenWorld_NoLastRoom).
//
// A blow has two halves, the damage and the shove, and the game sets both before the player's own
// handler reads them. So the handler sheds them first, whatever set them: a sprite, a spike tile, a bomb.
// Sprites that take or carry do so on contact, before any blow, so contact is refused as well.
//
// A pit that leads to a room below stays a way down. A pit that only hurts would carry the player back
// to where he entered the room. He is put on the nearest ground beside it, about one tile away.
#include "game_hooks_internal.h"
#include "dev_teleport.h"
#include "src/dungeon.h"
#include "src/player.h"

enum {
  kRecoil = 1,
  kMountainWithoutFloor = 5,
  kPyramidArea = 0x5b,
  kSpareRadius = 48,
};

bool GameHook_TouchIsHarmless(void) {
  return OpenWorld_On(kOpenWorld_NoHarm);
}

void GameHook_ShedHarm(void) {
  if (!OpenWorld_On(kOpenWorld_NoHarm) || !(link_give_damage | link_electrocute_on_touch))
    return;
  link_give_damage = 0;
  link_electrocute_on_touch = 0;
  if (link_auxiliary_state != kRecoil)
    return;
  link_auxiliary_state = 0;
  link_incapacitated_timer = 0;
}

static bool FallOnlyHurts(void) {
  return player_is_indoors ? Dungeon_IsPitThatHurtsPlayer() : (uint8)overworld_screen_index == kMountainWithoutFloor;
}

static bool FallEndsInLastRoom(void) {
  return player_is_indoors ? !Dungeon_IsPitThatHurtsPlayer() && dung_hdr_travel_destinations[0] == 0
                           : (uint8)overworld_screen_index == kPyramidArea;
}

bool GameHook_PitIsSpared(void) {
  bool spared = (OpenWorld_On(kOpenWorld_NoHarm) && FallOnlyHurts()) || (OpenWorld_On(kOpenWorld_NoLastRoom) && FallEndsInLastRoom());
  if (!spared)
    return false;
  DevArea area = DevTeleport_Area();
  int rx = (int16)(link_x_coord - area.ox), ry = (int16)(link_y_coord - area.oy), sx, sy;
  DevTeleport_Validate(rx, ry, -1, &sx, &sy);
  if (sx < 0 || abs(sx - rx) > kSpareRadius || abs(sy - ry) > kSpareRadius)
    return false;
  link_x_coord = area.ox + sx;
  link_y_coord = area.oy + sy;
  ApplyLinksMovementToCamera();
  player_near_pit_state = 0;
  link_speed_setting = 0;
  link_direction = 0;
  link_x_vel = link_y_vel = 0;
  link_player_handler_state = kPlayerState_Ground;
  Link_CancelDash();
  return true;
}
