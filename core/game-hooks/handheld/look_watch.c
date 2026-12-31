/* @layer core-game-hooks @kind native */
// Which OAM entries a sprite that was hit, a flame or the big bomb wrote. An entry is known by the draw
// that wrote it: the buffer is read before and after, as the sprite packs do it (sprite_replace_tags.c).
#include "look_parts.h"
#include "handheld.h"

#include "src/sprite.h"
#include "src/variables.h"

enum {
  kOamBytes = kLook_OamSlots * 4,
  kTimer = 0x7f,
  kWhiteUntil = 0x14,  // the handheld shows the hit in white while the timer is above this
  kNeverFlashes = 251,
  kRowBits = 0xe,
  kSprite_KodongoFire = 0x87,
  kFollower_BigBomb = 13,
  kBombCell = 0x22,
};

static LookEntry s_entries[kLook_OamSlots];
static uint8 s_bytes[kLook_OamSlots][4], s_before[kOamBytes];
static uint8 s_open_marks, s_hit_row, s_own_row;
static bool s_is_open, s_is_touched;

static void Open(uint8 marks) {
  if (marks == kLookMark_None || s_is_open) return;
  if (!s_is_touched) memset(s_entries, 0, sizeof(s_entries));
  s_is_touched = s_is_open = true;
  s_open_marks = marks;
  memcpy(s_before, oam_buf, kOamBytes);
}

static uint8 MarksOfHit(int k) {
  uint8 left = sprite_hit_timer[k] & kTimer;
  if (!Handheld(kHandheld_WhiteHitFlash) || left == 0) return kLookMark_None;
  uint8 shaken = left & 1 ? kLookMark_Shaken : kLookMark_None;
  if (sprite_give_damage[k] >= kNeverFlashes) return shaken;
  return shaken | (left >= kWhiteUntil ? kLookMark_White : kLookMark_OwnRow);
}

void LookWatch_OpenSprite(int k) {
  uint8 marks = MarksOfHit(k);
  s_own_row = sprite_oam_flags[k] & kRowBits;
  s_hit_row = (sprite_oam_flags[k] ^ sprite_obj_prio[k]) & kRowBits;
  if (sprite_type[k] == kSprite_KodongoFire && Handheld(kHandheld_FlamesInLampOnly) && player_is_indoors && dung_want_lights_out)
    marks |= kLookMark_Flame;
  Open(marks);
}

void LookWatch_OpenFollower(void) {
  if (follower_indicator == kFollower_BigBomb && Handheld(kHandheld_BigBombPulses)) Open(kLookMark_BigBomb);
}

void LookWatch_Close(void) {
  if (!s_is_open) return;
  s_is_open = false;
  const uint8 *now = (const uint8 *)oam_buf;
  for (int i = 0; i < kLook_OamSlots; i++) {
    const uint8 *entry = now + i * 4;
    if (memcmp(entry, s_before + i * 4, 4) == 0) continue;
    if (s_open_marks == kLookMark_BigBomb && entry[2] != kBombCell) continue;
    uint8 row = entry[3] & kRowBits;
    s_entries[i] = (LookEntry){s_open_marks, row == s_hit_row ? s_own_row : row};
    memcpy(s_bytes[i], entry, 4);
  }
}

void LookWatch_FrameEnd(void) {
  if (!s_is_touched) memset(s_entries, 0, sizeof(s_entries));
  s_is_touched = false;
}

const LookEntry *LookWatch_Entry(const Ppu *ppu, int slot) {
  const uint8 *b = s_bytes[slot];
  bool is_same = ppu->oam[slot * 2] == (b[0] | b[1] << 8) && ppu->oam[slot * 2 + 1] == (b[2] | b[3] << 8);
  return s_entries[slot].marks != kLookMark_None && is_same ? &s_entries[slot] : NULL;
}
