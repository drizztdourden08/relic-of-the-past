/* @layer core-game-hooks @kind native */
// A held statue moves in every direction (kFeatures6_StatuesAnyWay).
//
// Sprite 0x1c is the statue Link pushes by walking into it and pulls by holding A. The game allows
// one direction while he holds it: straight back. With the bit set the pad moves the pair in all
// eight directions. The two are one body then: a direction counts only when the statue has room,
// Link walks with his own collision, and the statue goes exactly as far as he went.
//
// What stops the statue is in statue_room.c.
//
// Nothing new is stored. Two bytes the game never uses for this sprite, sprite_B and sprite_C, hold
// where Link stands beside the statue while he holds it, so a save state carries them. A clear bit
// leaves every caller on the game's own code.
#include "game_hooks_internal.h"
#include "statue_hold.h"
#include "statue_room.h"
#include "src/player.h"
#include "src/sprite.h"

enum {
  kHoldsStatue = 2,
  // Link's place is stored with this added, so a held statue never has a zero there.
  kPlaceBase = 64,
  // More than this between the two in one frame is no step: Link was carried off.
  kMostStep = 4,
  kPushPace = 8,
  kDiagonalPace = 9,
  kPushFrames = 7,
  kScrapeFrames = 8,
  kScrapeSound = 0x22,
  kRight = 1,
  kLeft = 2,
  kDown = 4,
  kUp = 8,
  kAcross = kLeft | kRight,
  kAlong = kUp | kDown,
};

static bool IsOn(void) {
  return (enhanced_features6 & kFeatures6_StatuesAnyWay) && player_is_indoors;
}

static bool LinkHolds(void) {
  return (link_grabbing_wall & kHoldsStatue) && link_player_handler_state == kPlayerState_Ground && !link_auxiliary_state;
}

static int HeldStatue(void) {
  for (int k = kSpriteSlots - 1; k >= 0; k--)
    if (Statue_IsHere(k) && sprite_B[k])
      return k;
  return -1;
}

// The statue Link just took hold of: the one before him, by the test the statue itself makes.
static int TakeHold(void) {
  static const uint8 kFacing[4] = {4, 6, 0, 2};
  int best = -1, nearest = 0;
  for (int k = kSpriteSlots - 1; k >= 0; k--) {
    if (!Statue_IsHere(k) || sprite_floor[k] != link_is_on_lower_level)
      continue;
    uint16 x = Sprite_GetX(k) - link_x_coord + 16, y = Sprite_GetY(k) - link_y_coord + 12;
    if (x >= 35 || y >= 36 || link_direction_facing != kFacing[Sprite_DirectionToFaceLink(k, NULL)])
      continue;
    int away = Statue_Gap(x, 16) + Statue_Gap(y, 4);
    if (best >= 0 && away >= nearest)
      continue;
    best = k, nearest = away;
  }
  if (best >= 0) {
    sprite_B[best] = Sprite_GetX(best) - link_x_coord + kPlaceBase;
    sprite_C[best] = Sprite_GetY(best) - link_y_coord + kPlaceBase;
  }
  return best;
}

static int StepOf(int ways, int less, int more) { return ways & less ? -1 : ways & more ? 1
                                                                                        : 0; }

static int WaysWithRoom(int k, int ways) {
  int x = Sprite_GetX(k), y = Sprite_GetY(k);
  if ((ways & kAcross) == kAcross)
    ways &= ~kAcross;
  if ((ways & kAlong) == kAlong)
    ways &= ~kAlong;
  int dx = StepOf(ways, kLeft, kRight), dy = StepOf(ways, kUp, kDown);
  if (dx && (!Statue_HasRoom(k, x, y, dx, 0) || Statue_StopsLink(k, dx, 0)))
    ways &= ~kAcross, dx = 0;
  if (dy && (!Statue_HasRoom(k, x + dx, y, 0, dy) || Statue_StopsLink(k, dx, dy)))
    ways &= ~kAlong;
  return ways;
}

// player.c Link_APress_StatueDrag: the directions that move Link while he holds the statue
// (vanilla: the argument, the one away from it).
uint8 GameHook_StatueWays(uint8 away) {
  if (!IsOn() || !LinkHolds())
    return away;
  int k = HeldStatue();
  if (k < 0 && (k = TakeHold()) < 0)
    return away;
  int ways = WaysWithRoom(k, joypad1H_last & kJoypadH_AnyDir);
  link_speed_setting = (ways & kAcross) && (ways & kAlong) ? kDiagonalPace : kPushPace;
  return ways;
}

// How far the statue got of the way Link went, one pixel at a time.
static int Follow(int k, int way, bool across) {
  int step = way < 0 ? -1 : 1, gone = 0;
  for (; gone != way; gone += step) {
    int x = Sprite_GetX(k), y = Sprite_GetY(k);
    if (!Statue_HasRoom(k, x, y, across ? step : 0, across ? 0 : step))
      break;
    if (across)
      Sprite_SetX(k, x + step);
    else
      Sprite_SetY(k, y + step);
  }
  return gone;
}

// Link steps back along the axes the statue could not follow.
static void HoldLinkBack(bool across, bool along) {
  uint16 x = link_x_coord_prev, y = link_y_coord_prev;
  if (!across)
    link_x_coord_prev = link_x_coord;
  if (!along)
    link_y_coord_prev = link_y_coord;
  Sprite_NullifyHookshotDrag();
  link_x_coord_prev = x, link_y_coord_prev = y;
}

static void Scrape(int k) {
  if (sprite_delay_aux4[k])
    return;
  SpriteSfx_QueueSfx2WithPan(k, kScrapeSound);
  sprite_delay_aux4[k] = kScrapeFrames;
}

// Link steps along with his hands on the statue, except when he draws it back towards him. The pad
// says which: on a diagonal a frame can move one axis only.
static bool StepsAlong(void) {
  static const uint8 kBack[4] = {kDown, kUp, kRight, kLeft};
  return !(joypad1H_last & kBack[link_direction_facing >> 1]);
}

// sprite_main.c Sprite_1C_Statue, before its own move: true when the hold moves it this frame
// (vanilla: false).
bool GameHook_StatueFollows(int k) {
  if (!IsOn())
    return false;
  int held = HeldStatue();
  if (held >= 0 && held != k && LinkHolds())
    return true;
  if (!sprite_B[k])
    return false;
  int dx = link_x_coord + sprite_B[k] - kPlaceBase - Sprite_GetX(k), dy = link_y_coord + sprite_C[k] - kPlaceBase - Sprite_GetY(k);
  if (!LinkHolds() || sprite_floor[k] != link_is_on_lower_level || Statue_Gap(dx, 0) > kMostStep || Statue_Gap(dy, 0) > kMostStep) {
    sprite_B[k] = sprite_C[k] = 0;
    return false;
  }
  int gone_x = Follow(k, dx, true), gone_y = Follow(k, dy, false);
  if (gone_x != dx || gone_y != dy)
    HoldLinkBack(gone_x != dx, gone_y != dy);
  link_is_near_moveable_statue = sprite_A[k] = 1;
  if (!(gone_x | gone_y))
    return true;
  Scrape(k);
  if (StepsAlong())
    sprite_delay_main[k] = kPushFrames;
  return true;
}

// player_oam.c: the pull pose while Link holds something (vanilla: the argument).
bool GameHook_PullPose(bool holds) {
  return holds && !(IsOn() && LinkHolds() && HeldStatue() >= 0 && (bitmask_of_dragstate & 0xd));
}
