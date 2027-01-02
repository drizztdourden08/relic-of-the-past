/* @layer core-game-hooks @kind native */
// The sprite pack table the host pushes (sprite_replace_table.c), and the bank colors made from it
// (sprite_replace_palette.c). Private to the sprite_replace files.
#ifndef GAME_HOOKS_SPRITE_REPLACE_TABLE_H
#define GAME_HOOKS_SPRITE_REPLACE_TABLE_H

#include "src/types.h"

enum {
  // The sheet number that stands for the first sprite page (chars 0x000-0x0ff), whose tiles the game
  // streams in; there the tile is the char's low byte. Any other sheet is one of the four loaded
  // sheets of the second page, 64 tiles each.
  kReplaceSheet_FirstPage = 0xff,
  // The sheet number that stands for an item's own picture, wherever its tiles were streamed to: tiles 0
  // to 3 are its quarters, left to right and top to bottom. A narrow item has only 0 and 2.
  kReplaceSheet_Item = 0xfe,
  // The sheet number that stands for a person of a mod: the tile is the number the draw wrote, 0 to 0xff.
  kReplaceSheet_Person = 0xfd,
  // How many targets one table may hold; a target number above it means none.
  kReplaceMaxTargets = 1024,
  kReplaceNoTarget = 0xffff,
  // Palette row flag: the colors take part in the game's fades and flashes.
  kReplacePalette_FollowsGame = 1,
  // Streamed row flag: the tile is also the player's (his sword and shield), so it is left alone in a scene.
  kReplaceStreamed_NotInScenes = 1,
  // Targets one cast member can stand for at once: the persons of one sprite type, or a scene of the credits.
  kReplaceGroupTargets = 32,
};

typedef struct ReplaceGroup {
  uint16 targets[kReplaceGroupTargets];
  uint8 count;
  // An item's entries: their tiles count from |first_tile|, where its picture was streamed to.
  bool item;
  // A whole scene of the credits or of the opening story: the player may be among those it draws.
  bool scene;
  // A person of a mod, whose tiles are its own (mods/mod_people.c).
  bool person;
  uint8 first_tile;
} ReplaceGroup;

// The feature's gate is open and a table is loaded (sprite_replace_tags.c).
bool ReplaceTags_GateOpen(void);
// Whether a cast member drew in the last frame that had one.
bool ReplaceTags_Any(void);
// Who drew the entry the PPU holds in |slot|; NULL for nobody a pack casts, or for an entry written since.
struct Ppu;
const ReplaceGroup *ReplaceTags_Group(const struct Ppu *ppu, int slot);

bool ReplaceTable_Loaded(void);
// Fills |targets| with the targets cast by (|kind|, |id|) here and now; |subtype| is the sprite's
// variant, or 0xff. Returns how many.
int ReplaceTable_Cast(int kind, int id, int subtype, uint16 *targets, int max);
// The pack cell for tile |tile| of sheet |sheet| among |targets|, as sixteen words laid out like VRAM,
// or NULL. |target_out| receives the target it belongs to.
const uint16 *ReplaceTable_Cell(int sheet, int tile, const uint16 *targets, int count, uint16 *target_out);
// The same for a tile the game streams into a place of its choice, known by what it shows: |shown| is the
// tile in VRAM as it stands. Used when no sheet names the tile.
const uint16 *ReplaceTable_Streamed(const uint16 *shown, const uint16 *targets, int count, bool scene, uint16 *target_out);
// Whether |tile| is one of the pack's own tiles, as the two above return them.
bool ReplaceTable_HoldsTile(const uint16 *tile);
// The pack colors of |target| for sprite row |row|: sixteen words, the first unused; or NULL.
const uint16 *ReplaceTable_Palette(int target, int row, uint8 *flags_out);
// Whether the pack brings colors for any row of |target|.
bool ReplaceTable_HasColors(int target);

// One item picture of the HUD layer: the four tilemap words the game draws the item with, left to right
// and top to bottom, and what the pack shows in their place.
typedef struct ReplaceIcon {
  uint16 words[4];
  uint16 zero[2];
  uint16 colors[16];
  uint16 cells[4][16];
} ReplaceIcon;

const ReplaceIcon *ReplaceTable_Icons(int *count_out);

// Tags the entries |from|..|to| as receipt |item| (sprite_replace_tags.c), whatever handler is running. With
// |item| -1, or an item no pack casts, they keep the game's picture even inside a cast sprite's draw.
void SpriteReplace_TagItem(int item, const OamEnt *from, const OamEnt *to);

// The items of the HUD layer for the frame about to be drawn, and the end of that draw
// (sprite_replace_icons.c). |can_draw| is whether the renderer knows them, |open| the feature's gate.
struct Ppu;
void ReplaceIcons_HandOver(struct Ppu *ppu, bool can_draw, bool open);
void ReplaceIcons_DrawEnd(struct Ppu *ppu);

// What the last hand-over did (sprite_replace.c), for the probe in sprite_replace_probe.c: the slots
// redrawn, the banks in use, and the targets left as the game draws them for want of a bank.
typedef struct ReplaceDrawn {
  int slots, banks, dropped;
} ReplaceDrawn;

ReplaceDrawn SpriteReplace_LastDrawn(void);

// Writes the sixteen colors of a bank: the pack colors |pack|, carried through whatever the game is
// doing to sprite row |row| of |cgram| right now when |follows| is set.
void ReplacePalette_Fill(uint16 *bank, const uint16 *pack, int row, bool follows, const uint16 *cgram);
// The sixteen colors of sprite row |row| at rest, as the fill above takes them; the first is 0.
void ReplacePalette_RestRow(int row, uint16 *out);

// Drops every tag (sprite_replace_tags.c); called when the table changes.
void SpriteReplace_Reset(void);

// The record of who drew each OAM entry, for a tool that follows a run (sprite_replace_watch.c). Open
// returns false when no tool listens or another draw is still open; Close goes with a true Open.
bool ReplaceWatch_Open(int kind, int id, int subtype, int slot);
void ReplaceWatch_Close(void);
void ReplaceWatch_Item(const OamEnt *from, const OamEnt *to);
void ReplaceWatch_FrameEnd(void);
// The light picture listens too (light_scene.h), without Developer Tools. Once asked for, the record goes on while the
// light rests: only a running game can fill it, and the light may come back while the game stands still. And the four bytes of who drew
// |slot| in the last frame, the first one 0xff where nobody did.
void ReplaceWatch_SetLight(bool on);
const uint8 *ReplaceWatch_Owner(int slot);
// A draw that makes several figures names each entry's: |number| from 1, |height| above the ground. The light
// takes everything else one sprite drew for one body. FigureOf is 0 for an entry nobody named.
void ReplaceWatch_Figure(const OamEnt *entry, uint8 number, uint8 height);
uint8 ReplaceWatch_FigureOf(int slot, int *height);

#endif  // GAME_HOOKS_SPRITE_REPLACE_TABLE_H
