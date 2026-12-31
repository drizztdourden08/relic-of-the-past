/* @layer core-game-hooks @kind native */
// Walking speed (kFeatures4_WalkSpeedMask).
//
// player.c Link_HandleVelocity ends by turning one entry of its speed table into the velocity
// that Link_MovePosition applies this frame. The hook sits on that one value and scales it, so
// nothing else in the world changes pace: sprites, timers and scrolling run as shipped.
//
// The same function also moves the player down stairs, along a pit edge, through a door frame
// and across every scripted walk, so the value alone does not say "the player is walking". The
// test below does: normal play in a room or on the overworld, on foot (as himself or as the
// bunny), a direction held on the pad, and none of the states that own the pace for themselves.
// Anything that fails the test gets the vendored value back.
//
// What is scaled: plain walking (24, diagonal 16), walking while carrying or charging (20, 13),
// and both of those in tall grass or shallow water (20 and 13, then 16 and 8). They share one
// move and collision path, and the top result (48) stays under the dash (64), which the tile
// collision already handles.
//
// What stays vanilla: the dash, swimming and ice (they never reach the hook's value as walking),
// stairs, pit edges and the slide after one, door frames and room transitions, the pipes and the
// moving platform, recoil, and every walk the game scripts.
//
// A scaled step can end one pixel short of a wall or a screen edge that a plain step reaches, and
// every later scaled step then comes back to the same spot. A move that went nowhere is therefore
// followed by a plain step.
//
// The field is two bits of the WRAM gate word kRam_Features4: 0 is the game as shipped, 1 is one
// and a half times, 2 is double. A clear field returns the argument untouched.
#include "game_hooks_internal.h"
#include "src/player.h"
#include "mods/mod_hooks.h"

enum {
  kWalkSpeedHalfAgain = 1,
  kWalkSpeedDouble = 2,
  kModuleDungeon = 7,
  kModuleOverworld = 9,
  kModuleSpecialOverworld = 11,
  kSpeedSettingWalk = 0,
  kSpeedSettingCarry = 12,
  kForcedMoveDirections = 0xf,
};

static bool InFreePlay(void) {
  if (submodule_index != 0)
    return false;
  return main_module_index == kModuleDungeon || main_module_index == kModuleOverworld || main_module_index == kModuleSpecialOverworld;
}

static bool OnFoot(void) {
  return link_player_handler_state == kPlayerState_Ground || link_player_handler_state == kPlayerState_PermaBunny || link_player_handler_state == kPlayerState_TempBunny;
}

static bool PaceIsThePlayers(void) {
  if (link_is_running || link_speed_modifier || player_near_pit_state)
    return false;
  if ((force_move_any_direction & kForcedMoveDirections) || link_auxiliary_state)
    return false;
  if (flag_is_link_immobilized || player_on_somaria_platform || is_standing_in_doorway)
    return false;
  if (link_speed_setting != kSpeedSettingWalk && link_speed_setting != kSpeedSettingCarry)
    return false;
  return (joypad1H_last & kJoypadH_AnyDir) != 0;
}

// Link_MovePosition keeps the spot each move starts from.
static bool LastMoveWentNowhere(void) {
  uint16 from_x = link_x_coord_safe_return_lo | link_x_coord_safe_return_hi << 8;
  uint16 from_y = link_y_coord_safe_return_lo | link_y_coord_safe_return_hi << 8;
  return from_x == link_x_coord && from_y == link_y_coord;
}

// player.c Link_HandleVelocity: the velocity built from the speed table (vanilla: the argument).
uint8 GameHook_WalkSpeed(uint8 vel) {
  uint32 mode = (enhanced_features4 & kFeatures4_WalkSpeedMask) >> kFeatures4_WalkSpeedShift;
  bool scaled = mode == kWalkSpeedHalfAgain || mode == kWalkSpeedDouble;
  if (!scaled && !Mods_Wants(kModHook_Walk))
    return vel;
  if (!InFreePlay() || !OnFoot() || !PaceIsThePlayers() || LastMoveWentNowhere())
    return vel;
  if (scaled)
    vel = mode == kWalkSpeedDouble ? vel * 2 : vel + vel / 2;
  return Mods_WalkSpeed(vel);
}
