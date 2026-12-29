/* @layer core-game-hooks @kind native */
// The language's own tilemap font: 2bpp tiles the credits upload to VRAM $7000 in place of the US font.
// Only a Japanese set (dialogue_flags bit 2) takes the Japanese font: its ending captions, credits and
// death-count digits name tiles 0x000-0x1ff, a 512-tile font built from the dialogue glyphs, twice the
// 0x800 words of the US font. That font comes only from the Japanese graphics pack (JaGraphics_TilemapFont),
// never from a set: without the pack the Japanese font is not ready and the original upload runs. The file
// select (main module 1) takes its first 0x1a00 bytes, tiles 0x000-0x19f, whenever the set is ready
// (SelectLayout_JapaneseFont), in either layout: its names, labels and kana grid draw from them, and the
// sprite sheet uploaded right after moves above them (GameHook_FileSelectSheetVram). A Latin set's font is
// the font of its own cartridge, which places letters and digits elsewhere than the US font: the file select
// takes its first 256 tiles, since its stripes name those places. The credits take all of it while the set's
// own tile map is the one read: a German or French cartridge uploads 512 tiles there, and its text names the
// umlaut, sharp s and accent tiles above 0xff. A set read from a patched US cartridge has 256.
// Gate: kLangGfx_Menus for the file select fonts, kLangGfx_Ending for the credits font. Off or with no font
// from the set or the pack, the original upload runs.
#include "game_hooks_internal.h"
#include "gba_alttp.h"
#include "src/features.h"
#include <stdlib.h>

enum {
  kFontMaxBytes = 0x2000,
  kLatinFontBytes = 0x1000,
  kFileSelectFontBytes = 0x1a00,
  kJapaneseFlag = 4,
  kModuleFileSelect = 1,
  kModuleCredits = 0x1a,
};

static uint8 *g_font;
static int g_font_len;

bool LanguageScreensFont_Set(const void *data, int len) {
  if (len < 0 || len > kFontMaxBytes || (len > 0 && data == NULL)) return false;
  uint8 *copy = NULL;
  if (len > 0) {
    copy = (uint8 *)malloc((size_t)len);
    if (copy == NULL) return false;
    memcpy(copy, data, (size_t)len);
  }
  free(g_font);
  g_font = copy;
  g_font_len = copy != NULL ? len : 0;
  return true;
}

void LanguageScreensFont_Clear(void) {
  LanguageScreensFont_Set(NULL, 0);
}

static const uint8 *JapaneseFont(void) {
  uint32 size = 0;
  const uint8 *font = JaGraphics_TilemapFont(&size);
  return font != NULL && size == kFontMaxBytes ? font : NULL;
}

bool LanguageScreensFont_Ready(void) {
  return JapaneseFont() != NULL;
}

static bool CreditsUseSetFont(void) {
  int map_size = 0;
  return main_module_index == kModuleCredits && g_font_len >= kLatinFontBytes && LanguageScreens_PieceOn(kLangGfx_Ending)
      && (g_zenv.dialogue_flags & kJapaneseFlag) == 0 && LanguageScreensAssets_Host(kLangAsset_CreditsMap, &map_size) != NULL;
}

bool GameHook_TransferTilemapFont(uint16 *dst) {
  if (main_module_index == kModuleFileSelect) LanguageScreens_HoldMenus();
  if (!LanguageScreens_On() || GbaAlttp_CreditsUseUsFont()) return false;
  bool menus = LanguageScreens_PieceOn(kLangGfx_Menus);
  if (menus && g_font_len >= kLatinFontBytes && main_module_index == kModuleFileSelect) {
    memcpy(dst, g_font, kLatinFontBytes);
    return true;
  }
  if (CreditsUseSetFont()) {
    memcpy(dst, g_font, g_font_len);
    return true;
  }
  const uint8 *font = JapaneseFont();
  if (font == NULL) return false;
  if (menus && main_module_index == kModuleFileSelect && SelectLayout_JapaneseFont()) {
    memcpy(dst, font, kFileSelectFontBytes);
    return true;
  }
  if (!LanguageScreens_PieceOn(kLangGfx_Ending) || (g_zenv.dialogue_flags & kJapaneseFlag) == 0
      || main_module_index != kModuleCredits)
    return false;
  memcpy(dst, font, kFontMaxBytes);
  return true;
}
