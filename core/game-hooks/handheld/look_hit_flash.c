/* @layer core-game-hooks @kind native */
/**
 * A hit shows in white and shakes the enemy, in place of the colors of other rows.
 *
 * The handheld gives a hit sprite a row of one light color with a darker outline while its timer is above
 * 0x13 (ROM 0x080c1ed4), and sets every entry two dots aside on each odd count (0x080c60f8).
 */
#include "look_parts.h"
#include "handheld.h"

enum { kWhite = 0x7fff,
       kOutline = 0x4a52,
       kOutlinePlace = 5,
       kShake = 2,
       kRowMask = 0xe00,
       kHidden = 0xf0 };

static void Shake(Ppu *ppu, int slot) {
  uint16 *entry = &ppu->oam[slot * 2], *high = &ppu->oam[0x100 + (slot >> 3)];
  int bit = (slot & 7) * 2, x = ((*entry & 0xff) | (*high >> bit & 1) << 8) + kShake;
  *entry = (uint16)((*entry & 0xff00) | (x & 0xff));
  *high = (uint16)((*high & ~(1 << bit)) | (x >> 8 & 1) << bit);
}

static void FillWhite(Ppu *ppu) {
  uint16 *bank = &ppu->cgram[kPpuReplacePalBase + kLook_WhiteBank * 16];
  for (int i = 0; i < 16; i++) bank[i] = i == kOutlinePlace ? kOutline : kWhite;
}

void LookHitFlash_Apply(Ppu *ppu) {
  if (!Handheld(kHandheld_WhiteHitFlash)) return;
  for (int i = 0; i < kLook_OamSlots; i++) {
    const LookEntry *entry = LookWatch_Entry(ppu, i);
    if (entry == NULL || (ppu->oam[i * 2] >> 8) == kHidden) continue;
    uint8 marks = entry->marks;
    if (marks & (kLookMark_White | kLookMark_OwnRow))
      ppu->oam[i * 2 + 1] = (uint16)((ppu->oam[i * 2 + 1] & ~kRowMask) | entry->row << 8);
    if ((marks & kLookMark_White) && Looks_TakeBank(ppu, kLook_WhiteBank)) {
      FillWhite(ppu);
      ppu->oamReplaceBank[i] = kLook_WhiteBank;
    }
    if (marks & kLookMark_Shaken) Shake(ppu, i);
  }
}
