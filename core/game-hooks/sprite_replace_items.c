/* @layer core-game-hooks @kind native */
// Which draws of an item a sprite pack may redraw. The receipt ceremony, the chests, the falling prizes and
// every world item the randomizer places end in one receipt picture, streamed to a tile block that differs
// from draw to draw; the draw that wrote the entries says which item they show (SpriteReplace_TagItem).
//
// A capacity upgrade's icon, another game's icon and the retro quiver borrow a receipt's entries for a
// picture of their own. They are not that item, so they stay as they are drawn.
#include "game_hooks_internal.h"
#include "sprite_replace.h"
#include "sprite_replace_table.h"
#include "mods/mod_items.h"

enum { kNotAnItem = -1,
       kNoRow = 0xff };

static bool QuiverShown(uint8 item) {
  return GameHook_QuiverPalette(item, kNoRow) != kNoRow;
}

void GameHook_ReplaceItemOam(int item, const OamEnt *from, const OamEnt *to) {
  SpriteReplace_TagItem(item >= 0 && QuiverShown((uint8)item) ? kNotAnItem : item, from, to);
}

void GameHook_ReplaceHoldUpOam(uint8 item, const OamEnt *from, const OamEnt *to) {
  if (ModItems_StandsIn(item)) {
    SpriteReplace_TagItem(ModItems_PictureOf(item), from, to);
    return;
  }
  bool borrowed = GameHook_ReceiptPalette(item, kNoRow) != kNoRow;
  GameHook_ReplaceItemOam(borrowed ? kNotAnItem : item, from, to);
}

void GameHook_ReplaceWorldItemOam(uint8 grant, const OamEnt *from, const OamEnt *to) {
  uint8 item = GameHook_GrantPresentationOf(grant), row = 0;
  bool borrowed = GameHook_ReceiptPaletteFor(grant, kNoRow) != kNoRow;
  GameHook_ColoredRupeeGem(grant, &item, &row);
  GameHook_ReplaceItemOam(borrowed ? kNotAnItem : item, from, to);
}
