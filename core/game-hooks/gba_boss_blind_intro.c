/* @layer core-game-hooks @kind native */
#include "gba_boss.h"
#include "gba_boss_blind_internal.h"
#include "gba_alttp_internal.h"

#include "src/variables.h"
#include "src/misc.h"
#include "src/sprite.h"
#include "src/sprite_main.h"

/**
 * How the fight with the thief boss of arena 0xEC starts (routine 0x080FF824 and the three extra
 * states of table 0x0817ADAC).
 *
 * He waits as a figure in the middle of the room until the player talks to him. The doors
 * then shut, the boss music starts and he appears.
 */

enum {
  kGraphicsBack = 9,
  kGraphicsFigure = 0x15,
  kFigurePalette = 7,
  kFigureParts = 3,
  kWaitNoTouchTime = 0x10,
  kAppearTime = 0x60,
  kRetreatMoveTime = 0x40,
  kButtonA = 0x80,
  kTalkMessageCode = 0x1aa,
  kMessageCodeBias = 3,
  kDoorSubmodule = 5,
};

static const int8 kBarrierBox[4] = {0, 0, 0x10, 0x18};
static const int8 kTalkBox[4] = {-8, 0x10, 0x20, 0x10};

/** Whether the player's hit box overlaps a box given as x, y, width, height from the sprite. */
static bool PlayerInBox(int k, const int8 *box) {
  SpriteHitBox hb;
  uint16 x = Sprite_GetX(k) + box[0];
  uint16 y = Sprite_GetY(k) + box[1];
  Link_SetupHitBox(&hb);
  hb.r4_spr_xlo = (uint8)x;
  hb.r10_spr_xhi = x >> 8;
  hb.r5_spr_ylo = (uint8)y;
  hb.r11_spr_yhi = y >> 8;
  hb.r6_spr_xsize = box[2];
  hb.r7_spr_ysize = box[3];
  return CheckIfHitBoxesOverlap(&hb);
}

/** He waits in the shape of the wounded uncle, whose sheet the room carries (table 0x0817B2D4). */
static void DrawFigure(int k) {
  static const DrawMultipleData kFigure[kFigureParts] = {
    {0, 0, 0x0e08, 2},
    {-8, 9, 0x0c20, 2},
    {8, 9, 0x4c20, 2},
  };
  Sprite_DrawMultiplePlayerDeferred(k, kFigure, kFigureParts, NULL);
}

void GbaBoss_BlindPrep(int k) {
  sprite_state[k] = 9;
  sprite_anim_clock[k] = 0;
  sprite_delay_aux2[k] = 0x4f;
  sprite_C[k] = kBlind_Wait;
  sprite_D[k] = 2;
  sprite_head_dir[k] = 4;
  sprite_graphics[k] = kGraphicsFigure;
  sprite_oam_flags[k] = kFigurePalette;
  sprite_ignore_projectile[k] = 2;
  sprite_y_lo[k] += 8;
  sprite_x_lo[k] += 8;
  GbaBlind_SetTouchDamage(k);
  byte_7E0B69 = 0;
}

static void WaitForTalk(int k) {
  sprite_delay_aux4[k] = kWaitNoTouchTime;
  if (PlayerInBox(k, kBarrierBox))
    Sprite_HaltAllMovement();
  if (!PlayerInBox(k, kTalkBox) || !(filtered_joypad_L & kButtonA))
    return;
  Sprite_ShowMessageUnconditional(GbaAlttpCartridgeLine(kTalkMessageCode - kMessageCodeBias));
  sprite_C[k] = kBlind_ShutDoors;
}

// The cartridge's door routine (0x0806D844) leaves this room's doors open on entry, as the base game
// does for his room there. He shuts them himself, in the scene below.
bool GbaAlttp_DoorsWaitForBoss(void) {
  return GbaBoss_ArenaRoom() == kGbaBossRoomBlind;
}

static void ShutDoors(int k) {
  sprite_C[k] = kBlind_Appear;
  if (BYTE(dung_flag_trapdoors_down) == 0) {
    BYTE(dung_flag_trapdoors_down)
    ++;
    BYTE(dung_cur_door_pos) = 0;
    BYTE(door_animation_step_indicator) = 0;
    submodule_index = kDoorSubmodule;
  }
  GbaBoss_StartMusic();
}

static void Appear(int k) {
  SpawnBossPoof(k);
  sprite_C[k] = kBlind_Retreat;
  sprite_delay_aux2[k] = kAppearTime;
  sprite_graphics[k] = kGraphicsBack;
  sprite_oam_flags[k] = kBlindArenaPalette;
  sprite_y_lo[k] -= 8;
}

void GbaBlind_RunIntro(int k) {
  sprite_graphics[k] = kGraphicsFigure;
  sprite_oam_flags[k] = kFigurePalette;
  DrawFigure(k);
  if (Sprite_ReturnIfInactive(k))
    return;
  if (sprite_C[k] == kBlind_Wait)
    WaitForTalk(k);
  else if (sprite_C[k] == kBlind_ShutDoors)
    ShutDoors(k);
  else
    Appear(k);
}

/**
 * The base game checks touch damage here with a fixed box below him, which is where the player
 * stands after the talk, so the cartridge leaves the whole check out in this arena.
 */
void GbaBlind_RunRetreat(int k) {
  sprite_obj_prio[k] |= 0x30;
  Blind_Draw(k);
  sprite_oam_flags[k] = kBlindArenaPalette;
  if (Sprite_ReturnIfInactive(k))
    return;
  if (!(++sprite_subtype2[k] & 1))
    sprite_delay_main[k]++;
  byte_7E0B69++;
  sprite_x_hi[k] = HIBYTE(link_x_coord);
  sprite_y_hi[k] = HIBYTE(link_y_coord);
  sprite_graphics[k] = kGraphicsBack;
  if (sprite_delay_aux2[k] == 0) {
    sprite_C[k]++;
    sprite_delay_main[k] = 255;
    sprite_ignore_projectile[k] = 0;
    sprite_anim_clock[k] = 0;
  } else if (sprite_delay_aux2[k] < kRetreatMoveTime) {
    sprite_y_vel[k] = (uint8)-8;
    Sprite_MoveY(k);
  }
  Blind_Animate(k);
  sprite_head_dir[k] = 4;
}
