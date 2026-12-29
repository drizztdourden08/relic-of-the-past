/* @layer core-game-hooks @kind native */
// The ZSPR reader shared by this player's own sheet (player_sprite.c) and the sheets of other players
// (other_players_sheets.c). A sheet carries 0x7000 bytes of 4bpp tiles plus a palette block: four outfits
// of fifteen colors, then two glove colors.
#include "game_hooks_internal.h"
#include "zspr.h"
#include "src/load_gfx.h"

enum {
  kOutfitBytes = kZspr_Outfits * kZspr_ColorsPerOutfit * 2,
  kGloveBytes = 4,  // 2 colors x 2 bytes
  kHeaderBytes = 27,
};

static uint32 ReadWord(const uint8 *b) { return b[0] | (b[1] << 8); }
static uint32 ReadDword(const uint8 *b) { return b[0] | (b[1] << 8) | (b[2] << 16) | ((uint32)b[3] << 24); }

bool Zspr_Parse(const uint8 *data, size_t len, ZsprSheet *out) {
  if (data == NULL || len < kHeaderBytes || memcmp(data, "ZSPR", 4) != 0) {
    printf("[PlayerSprite] Not a ZSPR sheet\n");
    return false;
  }
  uint32 px_off = ReadDword(data + 9), px_len = ReadWord(data + 13);
  uint32 pal_off = ReadDword(data + 15), pal_len = ReadWord(data + 19);
  if (px_len != kZspr_SheetBytes || (uint64)px_off + px_len > len || (uint64)pal_off + pal_len > len) {
    printf("[PlayerSprite] Malformed ZSPR header (px=%u+%u pal=%u+%u len=%u)\n",
           px_off, px_len, pal_off, pal_len, (unsigned)len);
    return false;
  }
  out->tiles = data + px_off;
  out->has_palette = pal_len >= kOutfitBytes;
  if (!out->has_palette) return true;
  for (int i = 0; i < kZspr_Outfits * kZspr_ColorsPerOutfit; i++)
    out->outfits[i] = (uint16)ReadWord(data + pal_off + i * 2);
  bool own_gloves = pal_len >= kOutfitBytes + kGloveBytes;
  for (int i = 0; i < 2; i++)
    out->gloves[i] = own_gloves ? (uint16)ReadWord(data + pal_off + kOutfitBytes + i * 2) : kGlovesColor[i];
  return true;
}
