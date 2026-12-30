/* @layer core-game-hooks @kind native */
// The two banks of Japanese layout tables with another language's words, and which one is in use. See
// ja_layout_words.h. The host fills them with WasmSetJapaneseLayoutTable, under the table numbers of
// WasmSetLanguageScreenTable: the select file tables, the name grid and the tilemaps of the four screens.
#include "game_hooks_internal.h"
#include <stdlib.h>

enum {
  kFirstTable = kLangTbl_SelectFileFunc3,
  kTables = kLangTbl_NameGrid - kLangTbl_SelectFileFunc3 + 1,
  kAssetIdBase = 0x40,
  kFirstSlot = 6,
  kSlots = 4,
  kEntries = kTables + kSlots,
  kStripeRoom = 320,
  kTilemapRoom = 0x2000,
  kGridBytes = 320,
};

typedef struct Entry {
  uint8 *data;
  uint32 size;
} Entry;

static Entry g_banks[kJaWords_Banks][kEntries];

static int EntryOf(int id) {
  if (id >= kFirstTable && id < kFirstTable + kTables)
    return id - kFirstTable;
  int slot = id - kAssetIdBase - kFirstSlot;
  return slot >= 0 && slot < kSlots ? kTables + slot : -1;
}

static bool Full(int bank) {
  for (int i = 0; i < kEntries; i++) {
    if (g_banks[bank][i].data == NULL)
      return false;
  }
  return true;
}

static bool SetIsJapanese(void) {
  return SelectLayout_OfSet() == kSelectLayout_Ja;
}

static int Bank(void) {
  bool own = LanguageScreens_PieceOn(kLangGfx_Menus) && !SetIsJapanese() && Full(kJaWords_Set);
  return own ? kJaWords_Set : kJaWords_English;
}

bool JaLayoutWords_Ready(void) {
  return SelectLayout_Preferred() == kSelectLayout_Ja && !LanguageJa_LayoutReady() && Full(Bank());
}

bool JaLayoutWords_On(void) {
  return JaLayoutWords_Ready() && LanguageJa_On();
}

static const Entry *InUse(int entry) {
  if (entry < 0 || !JaLayoutWords_Ready())
    return NULL;
  return &g_banks[Bank()][entry];
}

const void *JaLayoutWords_Table(int id, int *len) {
  if (id < kFirstTable || id >= kFirstTable + kTables)
    return NULL;
  const Entry *e = InUse(EntryOf(id));
  if (e == NULL)
    return NULL;
  *len = (int)e->size;
  return e->data;
}

const uint8 *JaLayoutWords_Tilemap(int slot, uint32 *size) {
  const Entry *e = InUse(EntryOf(kAssetIdBase + slot));
  if (e == NULL)
    return NULL;
  *size = e->size;
  return e->data;
}

static bool Fits(int id, int len) {
  if (id == kLangTbl_NameGrid)
    return len == kGridBytes;
  return len > 0 && len <= (id >= kAssetIdBase ? kTilemapRoom : kStripeRoom);
}

// |id| as in WasmSetLanguageScreenTable, |bank| kJaWords_Set or kJaWords_English. Returns 1 when taken.
EMSCRIPTEN_KEEPALIVE
int WasmSetJapaneseLayoutTable(int id, const void *data, int len, int bank) {
  int entry = EntryOf(id);
  if (entry < 0 || bank < 0 || bank >= kJaWords_Banks || data == NULL || !Fits(id, len))
    return 0;
  uint8 *copy = (uint8 *)malloc((size_t)len);
  if (copy == NULL)
    return 0;
  memcpy(copy, data, (size_t)len);
  Entry *e = &g_banks[bank][entry];
  free(e->data);
  *e = (Entry){copy, (uint32)len};
  LanguageScreensAssets_Apply(LanguageScreens_On());
  return 1;
}

// Drops both banks.
EMSCRIPTEN_KEEPALIVE
void WasmClearJapaneseLayout(void) {
  for (int bank = 0; bank < kJaWords_Banks; bank++) {
    for (int i = 0; i < kEntries; i++) {
      free(g_banks[bank][i].data);
      g_banks[bank][i] = (Entry){NULL, 0};
    }
  }
  LanguageScreensAssets_Apply(LanguageScreens_On());
}
