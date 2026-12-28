/* @layer core-game-hooks @kind native */
/**
 * The mirror shield on the shelf of the second cartridge's shield shop.
 *
 * The cartridge points the shelf at the player's own shield picture. Here those tiles hold
 * the shield he carries and the side he shows of it, and the cell the record names holds the
 * sleeping sign. So the picture is the one the shield has when it is received, drawn the way
 * the other shelves with a received item are: into tiles of the sprite's own, kept while an
 * item is held up. The price and the shadow come from the cartridge's record.
 */
#include "gba_alttp_internal.h"
#include "game_hooks_internal.h"
#include "sprite_art_slots.h"

enum { kArtEntries = 1 };

static bool DrawShield(int k, uint8 item) {
  if (GameHook_HoldUpReceiptLive())
    return GameHook_DrawSpriteArtFromMemo(k, item, 0, 0);
  if (!GameHook_DrawSpriteAsReceiptItem(k, item, 0, 0))
    return false;
  GameHook_CommitSpriteArt(k);
  GameHook_MemoSpriteArt(k, item);
  return true;
}

void GbaAlttpDrawMirrorShelf(int k, uint8 item, const DrawMultipleData *around, int count) {
  Oam_AllocateDeferToPlayer(k);
  if (!DrawShield(k, item))
    return;
  oam_cur_ptr += kArtEntries * sizeof(OamEnt);
  oam_ext_cur_ptr += kArtEntries;
  Sprite_DrawMultiple(k, around, count, NULL);
}
