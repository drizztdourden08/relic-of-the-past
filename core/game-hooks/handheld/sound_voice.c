/* @layer core-game-hooks @kind native */
// Link's shouts, from the player's cartridge.
//
// The cartridge's own sounds 0x00 to 0x08 are the original's effect with a recording beside it: one
// for the swing of each sword, a hop, the spin, a fall into a pit, a hit and the last breath. Here only
// the recording is added, at the moment the original raises its effect. Some of those effects belong to
// other things as well, so what Link does decides whether it was he.
#include "game_hooks_internal.h"
#include "handheld.h"
#include "sounds.h"
#include "src/player.h"
#include "tone_mix.h"

enum {
  kNoShout = -1,
  kShout_Swing = 0x00,  // one for each sword
  kShout_Hop = 0x04,
  kShout_Spin = 0x05,
  kShout_Fall = 0x06,
  kShout_Hit = 0x07,
  kShout_Dying = 0x08,

  kSwords = 4,
  kSfx1_Hop = 0x20,
  kSfx1_Hit = 0x26,
  kSfx1_Dying = 0x27,
  kSfx2_Fall = 0x1f,
  kSfx2_Spin = 0x23,

  kSpinStep = 2,
  kNextTurnStep = 3,  // the sword technique starts each further turn here (0x0809CD30)
  kScreenWidth = 256,
};

static bool SwingsNow(uint8 id) {
  return id <= kSwords && id == link_sword_type && button_b_frames <= 1 && (button_mask_b_y & 0x80) != 0;
}

static bool HopsNow(void) {
  return link_auxiliary_state != 0 || (link_actual_vel_z_mirror != 0 && !sign8(link_actual_vel_z_mirror));
}

static int ShoutOnFirst(uint8 id) {
  if (id == kSfx1_Hit) return kShout_Hit;
  if (id == kSfx1_Dying) return kShout_Dying;
  if (id == kSfx1_Hop && HopsNow()) return kShout_Hop;
  return SwingsNow(id) ? kShout_Swing + id - 1 : kNoShout;
}

static int ShoutOnSecond(uint8 id) {
  if (id == kSfx2_Fall) return kShout_Fall;
  uint8 step = step_counter_for_spin_attack;
  bool spins = link_player_handler_state == kPlayerState_SpinAttacking && (step == kSpinStep || step == kNextTurnStep);
  return id == kSfx2_Spin && spins ? kShout_Spin : kNoShout;
}

void SoundVoice_Hear(int channel, uint8 id) {
  if (!Handheld(kHandheld_LinkVoice)) return;
  int shout = channel == kSoundChannel_Sfx1 ? ShoutOnFirst(id)
            : channel == kSoundChannel_Sfx2 ? ShoutOnSecond(id)
                                            : kNoShout;
  if (shout != kNoShout)
    SoundTones_Play((uint8)shout, ToneMix_PanAt((int16)(link_x_coord - BG2HOFS_copy2), kScreenWidth));
}
