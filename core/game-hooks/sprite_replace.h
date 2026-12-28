/* @layer core-game-hooks @kind native */
// Sprite packs: a person, boss or item drawn with a pack's own cells and colors, same size, every frame
// of every animation (sprite_replace.c). The seams below tag what a cast member draws; the PPU swaps the
// tagged entries' cells and, where the pack colors that row, reads one of eight private color banks.
#ifndef GAME_HOOKS_SPRITE_REPLACE_H
#define GAME_HOOKS_SPRITE_REPLACE_H

#include "src/types.h"

// This feature's bit in the WRAM gate word kRam_Features4: the top one. The bits below it are listed in
// features.h, flute_dig_spot.h and digging_game.h; GameHook_ParityMask strips this one under Vanilla Safe.
enum { kSpriteReplace_Gate = 1u << 31 };

// Who draws: a sprite slot (its type is the cast id), the follower (its kind is the id), or a whole
// scene of the credits or of the intro (the scene number is the id). The values are the table's.
enum {
  kReplaceCast_Sprite = 0,
  kReplaceCast_Follower = 1,
  kReplaceCast_Credits = 2,
  kReplaceCast_Intro = 3,
  kReplaceCast_Item = 4,
  kReplaceCast_Kinds = 5,
};

// Runs sprite slot |k|'s handler and tags the OAM entries it writes when a pack casts that sprite.
// With the gate off or no table loaded this is the plain call.
void GameHook_ReplaceRunSprite(int k, void (*run)(int k));
// The same around a draw routine that takes no argument: the follower, a credits scene, an intro scene.
void GameHook_ReplaceRun(int kind, int id, void (*run)(void));

// Frame end (GameHook_ModuleFrameEnd): a frame in which no cast member drew drops the old tags.
void GameHook_ReplaceFrameEnd(void);

// Before a frame is drawn (ZeldaDrawPpuFrame): turns the tags into the PPU's per-slot cells and banks,
// and fills the banks from the colors on screen so fades carry over. Leaves the PPU untouched when
// nothing is tagged.
struct Ppu;
void GameHook_ReplaceHandOver(struct Ppu *ppu);

#endif  // GAME_HOOKS_SPRITE_REPLACE_H
