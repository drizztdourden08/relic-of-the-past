/* @layer core-game-hooks @kind native */
// The host in the clearing: the flute boy's father on the stump, or the bully beside it. He is set up on
// his first frame, then runs the game of his world and draws it.
#include "grove_internal.h"

enum {
  kMagic = 0x5a,
  kFatherX = 232,
  kFatherY = 232,
  kBullyX = 278,
  kBullyY = 226,
  kTalkBox = 0x0d,       // the hit box of the creature on the same stump
  kNeverCulled = 0x80,
  kHarmless = 0x80,
};

static void SetUp(int k) {
  bool dark = Grove_InDark();
  memset(g_grove, 0, sizeof(*g_grove));
  g_grove->magic = kMagic;
  g_grove->host = (uint8)k;
  Sprite_SetX(k, kGrove_OriginX + (dark ? kBullyX : kFatherX));
  Sprite_SetY(k, kGrove_OriginY + (dark ? kBullyY : kFatherY));
  sprite_flags4[k] = kTalkBox;
  sprite_defl_bits[k] = kNeverCulled;
  sprite_ignore_projectile[k] = 1;
  sprite_flags2[k] = kHarmless;
  if (dark) GrovePots_Reset();
  else GroveBall_Reset();
}

void GameHook_GroveHost(int k) {
  if ((BYTE(overworld_screen_index) & 0x3f) != kGrove_LightArea || !Grove_OpenHere()) {
    sprite_state[k] = 0;
    return;
  }
  if (!Grove_IsHost(k)) SetUp(k);
  bool dark = Grove_InDark();
  Grove_StageBegin();
  if (dark) GrovePots_Draw();
  else GroveBall_Draw();
  Grove_StageEnd();
  if (Sprite_ReturnIfInactive(k)) return;
  if (dark) Sprite_BehaveAsBarrier(k);
  if (dark) GrovePots_Run(k);
  else GroveBall_Run(k);
  if (g_grove->phase >= kGrove_Ready) Grove_KeepLinkIn();
}
