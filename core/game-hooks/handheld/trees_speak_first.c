/* @layer core-game-hooks @kind native */
// The trees of the Dark World speak before they spit.
//
// In the original a touch throws the player back and brings a bomb, and then the tree talks. The
// handheld's tree (0x080f5900, 0x080f5a4c, 0x080f5ec0) does nothing on a touch: it moves its mouth while
// the player is near and answers him. Only the angry ones, after their one line, throw him back and spit.
#include "handheld.h"
#include "world.h"
#include "src/misc.h"
#include "src/player.h"
#include "src/sprite.h"
#include "src/sprite_main.h"
#include "src/variables.h"
#include "src/zelda_rtl.h"

enum {
  kState_Idle = 0,
  kState_Rage = 1,
  kState_Spit = 2,
  kBox_Talk = 7,
  kLine_Angry = 0x82,
  kLine_Friendly = 0x7d,
  kLine_FirstHint = 0x7e,
  kWasSpoken = 0x100,
  kThrowSpeed = 48,
  kThrowFrames = 16,
  kRageFrames = 48,
  kSpitFrames = 8,
  kSoundAt = 0x2e,
  kSound_Spit = 0x32,
  kBombAt = 7,
};

static const uint8 kHintAreas[] = {0x58, 0x5d, 0x72, 0x6b};
static const uint8 kMouth[8] = {1, 2, 3, 1, 3, 1, 2, 3};
static const uint8 kMouthFrames[8] = {13, 13, 13, 11, 11, 6, 16, 8};
static const uint8 kSpitMouth[5] = {0, 2, 3, 1, 0};

static void NextState(int k, uint8 frames) {
  sprite_ai_state[k]++;
  sprite_delay_main[k] = frames;
}

// True once an angry tree has said its line.
static bool AngryTreeSpoke(int k) {
  sprite_flags4[k] = kBox_Talk;
  if (sprite_A[k]) {
    int area = 0;
    while (area < countof(kHintAreas) - 1 && kHintAreas[area] != BYTE(overworld_screen_index)) area++;
    Sprite_ShowMessageUnconditional(kLine_FirstHint + area);
    sprite_A[k] = 0;
    return false;
  }
  bool friendly = !(sprite_x_lo[k] >> 4 & 1);
  if (!(Sprite_ShowSolicitedMessage(k, friendly ? kLine_Friendly : kLine_Angry) & kWasSpoken)) return false;
  sprite_A[k] = friendly;
  return !friendly;
}

static void ThrowPlayerBack(int k) {
  Link_CancelDash();
  link_incapacitated_timer = kThrowFrames;
  ProjectSpeedRet speed = Sprite_ProjectSpeedTowardsLink(k, kThrowSpeed);
  link_actual_vel_y = speed.y;
  link_actual_vel_x = speed.x;
  NextState(k, kRageFrames);
}

static bool PlayerIsNear(int k) {
  return (uint16)(Sprite_GetX(k) - link_x_coord + 0x28) < 0x48 && (uint16)(Sprite_GetY(k) - link_y_coord + 0x18) < 0x20;
}

static void MoveMouth(int k) {
  if (((k ^ frame_counter) & 15) || sprite_delay_main[k]) return;
  if (!PlayerIsNear(k)) {
    sprite_graphics[k] = 0;
    return;
  }
  int step = sprite_B[k] = (sprite_B[k] + 1) & 7;
  sprite_graphics[k] = kMouth[step];
  sprite_delay_main[k] = kMouthFrames[step];
}

static void Rage(int k) {
  if (sprite_delay_main[k] == kSoundAt) SpriteSfx_QueueSfx3WithPan(k, kSound_Spit);
  if (!sprite_delay_main[k]) NextState(k, kSpitFrames);
  sprite_graphics[k] = sprite_delay_main[k] >> 1 & 3;
}

static void Spit(int k) {
  sprite_graphics[k] = kSpitMouth[sprite_delay_main[k] >> 1];
  if (sprite_delay_main[k] == kBombAt) TalkingTree_SpawnBomb(k);
  if (!sprite_delay_main[k]) sprite_ai_state[k] = kState_Idle;
}

bool GameHook_TreeSpeaksFirst(int k) {
  if (!Handheld(kHandheld_TreesSpeakFirst)) return false;
  switch (sprite_ai_state[k]) {
    case kState_Rage: Rage(k); break;
    case kState_Spit: Spit(k); break;
    default:
      sprite_ai_state[k] = kState_Idle;
      if (AngryTreeSpoke(k)) ThrowPlayerBack(k);
      else MoveMouth(k);
  }
  return true;
}
