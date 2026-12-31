/* @layer core-game-hooks @kind native */
// The looks of the handheld on the finished picture: what the PPU holds is kept, changed for one draw and
// put back.
#include "looks.h"
#include "handheld.h"
#include "look_parts.h"

#include "sprite_replace_table.h"
#include "src/variables.h"

static const uint8 kSlots[] = {
  kHandheld_WhiteHitFlash,
  kHandheld_FlamesInLampOnly,
  kHandheld_PlainHands,
  kHandheld_BunnyKeepsMail,
  kHandheld_BigBombPulses,
  kHandheld_LampConeStays,
};

static struct {
  bool is_open, was_replace_active;
  uint8 sub_screen;
  uint8 high_x[kLook_OamSlots], high_y[kLook_OamSlots];
  uint16 oam[0x110];
  uint16 cgram[kPpuPlayerPalBase + 16];
} s_kept;

bool Looks_Any(void) {
  for (int i = 0; i < countof(kSlots); i++)
    if (Handheld(kSlots[i])) return true;
  return false;
}

bool Looks_TakeBank(Ppu *ppu, int bank) {
  if (ppu->replaceActive) return bank >= SpriteReplace_LastDrawn().banks;
  memset(ppu->oamReplaceBank, kPpuReplaceNone, sizeof(ppu->oamReplaceBank));
  memset(ppu->oamReplaceCell, 0, sizeof(ppu->oamReplaceCell));
  ppu->replaceActive = true;
  return true;
}

void GameHook_LooksBegin(Ppu *ppu) {
  if (!Looks_Any()) return;
  s_kept.is_open = true;
  s_kept.was_replace_active = ppu->replaceActive;
  s_kept.sub_screen = ppu->screenEnabled[1];
  memcpy(s_kept.oam, ppu->oam, sizeof(s_kept.oam));
  memcpy(s_kept.cgram, ppu->cgram, sizeof(s_kept.cgram));
  memcpy(s_kept.high_x, g_oam_x_high, sizeof(s_kept.high_x));
  memcpy(s_kept.high_y, g_oam_y_high, sizeof(s_kept.high_y));
  LookColors_Apply(ppu);
  LookHitFlash_Apply(ppu);
  LookFlames_Apply(ppu);
  LookBigBomb_Apply(ppu);
  LookLampCone_Apply(ppu);
}

void GameHook_LooksEnd(Ppu *ppu) {
  if (!s_kept.is_open) return;
  s_kept.is_open = false;
  LookBigBomb_End();
  ppu->replaceActive = s_kept.was_replace_active;
  ppu->screenEnabled[1] = s_kept.sub_screen;
  memcpy(ppu->oam, s_kept.oam, sizeof(s_kept.oam));
  memcpy(ppu->cgram, s_kept.cgram, sizeof(s_kept.cgram));
  memcpy(g_oam_x_high, s_kept.high_x, sizeof(s_kept.high_x));
  memcpy(g_oam_y_high, s_kept.high_y, sizeof(s_kept.high_y));
}
