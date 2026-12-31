/* @layer core-game-hooks @kind native */
// Sprite packs: a person, boss or item drawn with a pack's own cells and colors, same size, every frame
// of every animation (sprite_replace.c). The seams below tag what a cast member draws; the PPU swaps the
// tagged entries' cells and, where the pack colors that row, reads one of eight private color banks.
#ifndef GAME_HOOKS_SPRITE_REPLACE_H
#define GAME_HOOKS_SPRITE_REPLACE_H

#include "src/types.h"

// This feature's bit in the WRAM gate word kRam_Features4: the top one. The bits below it are listed in
// features.h, flute_dig_spot.h and minigames/seed_tables.h; GameHook_ParityMask strips this one under Vanilla Safe.
enum { kSpriteReplace_Gate = 1u << 31 };

// Who draws: a sprite slot (its type is the cast id), the follower (its kind is the id), a whole
// scene of the credits or of the intro (the scene number is the id), or an ancilla (its type is the id),
// as the flute's bird is one, or a person of a mod (its number is the id, mods/mod_people.h). The values
// are the table's.
enum {
  kReplaceCast_Sprite = 0,
  kReplaceCast_Follower = 1,
  kReplaceCast_Credits = 2,
  kReplaceCast_Intro = 3,
  kReplaceCast_Item = 4,
  kReplaceCast_Ancilla = 5,
  kReplaceCast_Person = 6,
  kReplaceCast_Kinds = 7,
};

// Runs sprite slot |k|'s handler and tags the OAM entries it writes when a pack casts that sprite.
// With the gate off or no table loaded this is the plain call.
void GameHook_ReplaceRunSprite(int k, void (*run)(int k));
// The same around a draw routine that takes no argument: the follower, a credits scene, an intro scene.
void GameHook_ReplaceRun(int kind, int id, void (*run)(void));
// The same around ancilla slot |k|'s handler.
void GameHook_ReplaceRunAncilla(int type, int k, void (*run)(uint8 type, int k));

// Frame end (GameHook_ModuleFrameEnd): a frame in which no cast member drew drops the old tags.
void GameHook_ReplaceFrameEnd(void);

// Items (sprite_replace_items.c). The hold-up draw just wrote the entries |from|..|to| as receipt |item|;
// a world draw wrote them for the assigned grant |grant|; or a hook drew them as receipt |item|, or as a
// picture no pack replaces when |item| is -1. A pack that casts the item redraws them.
void GameHook_ReplaceHoldUpOam(uint8 item, const OamEnt *from, const OamEnt *to);
void GameHook_ReplaceWorldItemOam(uint8 grant, const OamEnt *from, const OamEnt *to);
void GameHook_ReplaceItemOam(int item, const OamEnt *from, const OamEnt *to);

// Before a frame is drawn (ZeldaDrawPpuFrame): turns the tags into the PPU's per-slot cells and banks,
// and fills the banks from the colors on screen so fades carry over; and puts a pack's items on the HUD
// layer. Leaves the PPU untouched when nothing is tagged and no such item is on that layer.
struct Ppu;
void GameHook_ReplaceHandOver(struct Ppu *ppu, uint32 render_flags);
// After the draw: puts back the HUD tiles the hand-over blanked.
void GameHook_ReplaceDrawEnd(struct Ppu *ppu);

#endif  // GAME_HOOKS_SPRITE_REPLACE_H
