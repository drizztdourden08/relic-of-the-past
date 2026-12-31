/* @layer core-game-hooks @kind native */
// The parts of the looks (looks.c). Each one changes the PPU for one picture; looks.c puts it back.
#ifndef HANDHELD_LOOK_PARTS_H
#define HANDHELD_LOOK_PARTS_H

#include "src/types.h"
#include "snes/ppu.h"

enum { kLook_OamSlots = 128,
       kLook_WhiteBank = kPpuReplaceBanks - 1,
       kLook_FlameBank = kPpuReplaceBanks - 2 };

/** True when any look that changes the picture is on. */
bool Looks_Any(void);

/** Takes one of the private banks of the sprite packs for this picture. False when a pack needs it. */
bool Looks_TakeBank(Ppu *ppu, int bank);

void LookColors_Apply(Ppu *ppu);
void LookHitFlash_Apply(Ppu *ppu);
void LookFlames_Apply(Ppu *ppu);
void LookBigBomb_Apply(Ppu *ppu);
void LookBigBomb_End(void);
void LookLampCone_Apply(Ppu *ppu);

// ─── Who drew an entry (look_watch.c) ───

typedef enum LookMark {
  kLookMark_None = 0,
  kLookMark_White = 1,
  kLookMark_Shaken = 2,
  kLookMark_Flame = 4,
  kLookMark_BigBomb = 8,
  kLookMark_OwnRow = 16,
} LookMark;

typedef struct LookEntry {
  uint8 marks;
  uint8 row;  // the palette row it has without the colors of a hit
} LookEntry;

/** What is known of OAM slot |slot| in this picture, or NULL. */
const LookEntry *LookWatch_Entry(const Ppu *ppu, int slot);

// Around the draw of sprite |k|, and around the draw of the follower (sprite_replace_tags.c).
void LookWatch_OpenSprite(int k);
void LookWatch_OpenFollower(void);
void LookWatch_Close(void);
void LookWatch_FrameEnd(void);

#endif  // HANDHELD_LOOK_PARTS_H
