/* @layer core-game-hooks @kind native */
#include "gba_boss.h"
#include "gba_boss_blind_internal.h"

#include "src/variables.h"
#include "src/misc.h"
#include "src/sprite.h"
#include "src/sprite_main.h"

/**
 * The thief boss of arena 0xEC, as the cartridge runs him (routine 0x08100028).
 *
 * After his appearance (gba_boss_blind_intro.c) he fights as in the base game, but only loose
 * heads can end the fight (gba_boss_blind_rounds.c). While heads are out the sword cannot hurt
 * him. A head struck with the sword flies off (gba_boss_blind_head.c).
 */

enum {
  kEnginePalette = 1,
  kHiddenY = 0xf0,
  kHeadEntryInRobe = 6,
  kSwordProof = 0x40,
  kWideHitBox = 0x18,
  kHitCountFrame = 11,
};

static const uint8 kHeadEntry[10] = {4, 4, 4, 5, 5, 0, 0, 0, 0, 0};

int GbaBoss_BlindBody(void) {
  for (int j = 0; j < 16; j++) {
    if (sprite_state[j] == 9 && sprite_type[j] == kBlindType && sprite_A[j] == kBlindPart_Body)
      return j;
  }
  return -1;
}

static void StrengthenLasers(void) {
  for (int j = 0; j < 16; j++) {
    if (sprite_state[j] == 9 && sprite_type[j] == kBlindType && (sprite_A[j] & kBlindPart_Laser))
      GbaBlind_SetTouchDamage(j);
  }
}

/**
 * The fight itself runs on the engine's routine. Around it: the sword is refused while heads
 * are out, a hit is counted here so that the third one never ends the fight, his own head is
 * hidden while the loose ones fly, and he keeps the arena's colours.
 */
static void RunFight(int k) {
  uint8 graphics = sprite_graphics[k];
  bool heads_out = GbaBlind_HeadsLeft(k) != 0;
  bool counted = !Sprite_ReturnIfInactive(k) && sprite_F[k] == kHitCountFrame && sprite_delay_aux4[k] == 0;
  sprite_flags3[k] = heads_out ? sprite_flags3[k] | kSwordProof : sprite_flags3[k] & ~kSwordProof;
  if (counted)
    sprite_delay_aux4[k] = 1;
  Sprite_Blind_Blind_Blind(k);
  if (sprite_state[k] != 9)
    return;
  if (sprite_oam_flags[k] == kEnginePalette)
    sprite_oam_flags[k] = kBlindArenaPalette;
  if (heads_out) {
    GetOamCurPtr()[graphics < 10 ? kHeadEntry[graphics] : kHeadEntryInRobe].y = kHiddenY;
    sprite_flags4[k] = (kSpriteInit_Flags4[kBlindType] & 0xe0) | kWideHitBox;
  }
  if (counted)
    GbaBlind_CountHit(k);
  StrengthenLasers();
}

/**
 * Run one sprite of the thief boss. Returns false for the parts the cartridge leaves as they
 * are (the puff of smoke and the eye beams), so the engine's routine runs them.
 */
bool GbaBoss_Blind(int k) {
  uint8 part = sprite_A[k];
  if (part == kBlindPart_Head) {
    GbaBoss_BlindHead(k);
  } else if (part == kBlindPart_StruckHead) {
    GbaBoss_BlindStruckHead(k);
  } else if (part != kBlindPart_Body) {
    return false;
  } else if (sprite_C[k] >= kBlind_Wait) {
    GbaBlind_RunIntro(k);
  } else if (sprite_C[k] == kBlind_Retreat) {
    GbaBlind_RunRetreat(k);
  } else {
    RunFight(k);
  }
  return true;
}
