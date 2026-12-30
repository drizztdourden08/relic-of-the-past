/* @layer core-game-hooks @kind native */
// The asset half of the language screens: assets 74-78 (ending, credits) and 99-104 (menu tilemaps)
// are repointed in g_asset_ptrs, and sheets of kSprGfx / kBgGfx are overridden through
// core/wasm-build/emscripten_io.c. Each is applied only while its piece (kLangGfx_*, SlotPiece and SheetPiece)
// is live; turned off (or cleared) the original pointers go back, so the baked US data is what the game reads.
#include "game_hooks_internal.h"
#include "src/features.h"
#include "src/load_gfx.h"
#include <stdlib.h>

typedef struct {
  uint8 *data;
  uint32 size;
} Blob;

// Ids 0x300 + index: a tile patch for sprite sheet |index| (see ApplyPatch).
enum { kAssetIdBase = 0x40,
       kSheetIdBase = 0x100,
       kPatchIdBase = 0x300,
       kSheetBytes = 0x600,
       kTileBytes = 24,
       kFirstMenuSlot = 5 };
enum { kEndWordSheet = 45,
       kFloorLetterSheet = 97,
       kFirstHudSheet = 105,
       kLastHudSheet = 107 };
enum { kFirstSelectSlot = 6,
       kLastSelectSlot = 9,
       kBgSheetKind = 1,
       kModuleIntro = 0,
       kModuleAttract = 0x14,
       kIntroTheme = 35,
       kIntroSlot = 5 };

// The asset number of each slot, in kLangAsset_* order.
static const uint8 kSlotAsset[kLangAsset_Count] = {74, 75, 76, 77, 78, 99, 100, 101, 102, 103, 104};

// The piece that owns asset slot |slot|: the ending and credits assets (74-78) or the menu tilemaps (99-104).
static uint32 SlotPiece(int slot) {
  return slot < kFirstMenuSlot ? kLangGfx_Ending : kLangGfx_Menus;
}

// The piece that owns sheet |index| of |kind| (0 sprite, 1 background), for an override or a patch: the
// ending word sheet, the floor letter sheet and the HUD sheets have their own; every other sheet
// (the background sheets of the intro and file select, the title's presents sheet) belongs to the menus.
static uint32 SheetPiece(int kind, int index) {
  if (kind != 0) return kLangGfx_Menus;
  if (index == kEndWordSheet) return kLangGfx_Ending;
  if (index == kFloorLetterSheet) return kLangGfx_Maps;
  if (index >= kFirstHudSheet && index <= kLastHudSheet) return kLangGfx_Pause;
  return kLangGfx_Menus;
}

static Blob g_assets[kLangAsset_Count];
static Blob g_sheets[2][kLangSheetMax];
static Blob g_patches[kLangSheetMax];   // host patch: [count][tile indices][count * kTileBytes]
static Blob g_patched[kLangSheetMax];   // the baked sheet with the patch applied
static const uint8 *g_orig_ptr[kLangAsset_Count];
static uint32 g_orig_size[kLangAsset_Count];
static bool g_orig_taken;

static void TakeOriginals(void) {
  if (g_orig_taken) return;
  for (int i = 0; i < kLangAsset_Count; i++) {
    g_orig_ptr[i] = g_asset_ptrs[kSlotAsset[i]];
    g_orig_size[i] = g_asset_sizes[kSlotAsset[i]];
  }
  g_orig_taken = true;
}

// The baked sprite sheet |idx| with the host's tiles written over it, kept in g_patched[idx]. Lets a
// language replace only the tiles of one word and keep the rest of the sheet (the ending sheet also
// carries sprites the language has no copy of). NULL when there is no patch or the sheet is not raw-sized.
// The patch is the Japanese graphics pack's while its option is on, else a set's that is not Japanese (ApplyPatches).
static const uint8 *ApplyPatch(int idx, const uint8 *pdata, uint32 psize) {
  Blob *out = &g_patched[idx];
  AssetSheet_SetOverride(0, idx, NULL, 0);
  if (pdata == NULL || psize < 1) return NULL;
  uint32 count = pdata[0];
  if (psize != 1 + count + count * kTileBytes) return NULL;
  MemBlk base = FindInAssetArray(64, idx);
  if (base.ptr == NULL) return NULL;
  uint8 *buf = out->data != NULL ? out->data : (uint8 *)malloc(kSheetBytes * 2);
  if (buf == NULL) return NULL;
  out->data = buf;
  int len = kSheetBytes;
  if (base.size == kSheetBytes) memcpy(buf, base.ptr, kSheetBytes);
  else len = Decompress(buf, base.ptr);
  if (len != kSheetBytes) return NULL;
  for (uint32 i = 0; i < count; i++) {
    uint32 tile = pdata[1 + i];
    if ((tile + 1) * kTileBytes > kSheetBytes) continue;
    memcpy(buf + tile * kTileBytes, pdata + 1 + count + i * kTileBytes, kTileBytes);
  }
  out->size = kSheetBytes;
  return buf;
}

// Slots kFirstSelectSlot to kLastSelectSlot are the file select tilemaps (assets 100-103: name entry,
// select, copy, erase), drawn for the set's own layout: each applies only while that layout is the one
// its screen runs (select_layout.h).
static bool SelectSlotOff(int slot) {
  if (slot < kFirstSelectSlot || slot > kLastSelectSlot) return false;
  int screen = slot == kFirstSelectSlot ? kSelectScreen_Name : kSelectScreen_Select + slot - kFirstSelectSlot - 1;
  return SelectLayout_OfSet() != SelectLayout_ActiveOn(screen);
}

const uint8 *LanguageScreensAssets_Host(int slot, int *size) {
  if (slot < 0 || slot >= kLangAsset_Count || g_assets[slot].data == NULL) return NULL;
  *size = (int)g_assets[slot].size;
  return g_assets[slot].data;
}

// A Japanese set carries text only: its pictures come from the Japanese graphics pack alone (ja_graphics.c),
// so a Japanese set's own copy of a sheet, a patch or the intro tilemap is never drawn. Other sets keep theirs.
static bool SetPicturesDrawn(void) {
  return SelectLayout_OfSet() != kSelectLayout_Ja;
}

static void ApplyAssetSlots(bool on, bool held) {
  for (int i = 0; i < kLangAsset_Count; i++) {
    uint32 pack_size = 0;
    const uint8 *pack = i == kIntroSlot ? JaGraphics_IntroTilemap(&pack_size) : JaLayoutWords_Tilemap(i, &pack_size);
    bool host = on && g_assets[i].data != NULL && LanguageScreens_PieceOn(SlotPiece(i)) && !(held && i >= kFirstMenuSlot) && !SelectSlotOff(i) && (i != kIntroSlot || SetPicturesDrawn());
    if (pack != NULL) {
      g_asset_ptrs[kSlotAsset[i]] = pack;
      g_asset_sizes[kSlotAsset[i]] = pack_size;
      continue;
    }
    g_asset_ptrs[kSlotAsset[i]] = host ? g_assets[i].data : g_orig_ptr[i];
    g_asset_sizes[kSlotAsset[i]] = host ? g_assets[i].size : g_orig_size[i];
  }
}

static void ApplySheets(bool on, bool held) {
  for (int kind = 0; kind < 2; kind++) {
    for (int i = 0; i < kLangSheetMax; i++) {
      const Blob *b = &g_sheets[kind][i];
      uint32 pack_size = 0;
      const uint8 *pack = JaGraphics_Sheet(kind, i, &pack_size);
      bool use = on && b->data != NULL && !(held && kind == 1) && SetPicturesDrawn() && LanguageScreens_PieceOn(SheetPiece(kind, i));
      if (pack != NULL) AssetSheet_SetOverride(kind, i, pack, pack_size);
      else AssetSheet_SetOverride(kind, i, use ? b->data : NULL, b->size);
    }
  }
}

static void ApplyPatches(bool on) {
  for (int i = 0; i < kLangSheetMax; i++) {
    uint32 sheet_size = 0;
    if (g_sheets[0][i].data != NULL || JaGraphics_Sheet(0, i, &sheet_size) != NULL) continue;
    uint32 pack_size = 0;
    const uint8 *pack = JaGraphics_Patch(i, &pack_size);
    const uint8 *patched = NULL;
    if (pack != NULL) patched = ApplyPatch(i, pack, pack_size);
    else if (on && SetPicturesDrawn() && LanguageScreens_PieceOn(SheetPiece(0, i))) patched = ApplyPatch(i, g_patches[i].data, g_patches[i].size);
    if (patched != NULL) AssetSheet_SetOverride(0, i, patched, kSheetBytes);
    else AssetSheet_SetOverride(0, i, NULL, 0);
  }
}

void LanguageScreensAssets_Apply(bool on) {
  if (g_asset_ptrs[kSlotAsset[0]] == NULL) return;  // assets not loaded yet
  TakeOriginals();
  bool held = on && LanguageJa_SetHeldBack();
  ApplyAssetSlots(on, held);
  ApplySheets(on, held);
  ApplyPatches(on);
  LanguageScreens_RefreshHudTiles();
}

const uint8 *LanguageScreensAssets_SetSheet(int kind, int index) {
  return kind >= 0 && kind < 2 && index >= 0 && index < kLangSheetMax ? g_sheets[kind][index].data : NULL;
}

// The language's background sheets are drawn for its intro tilemap (asset 99). The file select loads
// the same sheets (tileset 35/81) under a frame, kSelectFile_Gfx0, drawn for the US sheets, and the
// overworld and the triforce room share some of them, so they are read only while the title's tileset
// loads: during the intro, and as the attract sequence ends and reloads it (attract.c's Death_Func31)
// before handing back to the intro; on the file select only by the Japanese layout's own sheet load.
static bool g_select_sheets;

static bool TitleTilesetLoading(void) {
  return main_module_index == kModuleIntro || (main_module_index == kModuleAttract && main_tile_theme_index == kIntroTheme);
}

bool LanguageScreens_SheetLive(int kind) {
  if (kind != kBgSheetKind || g_select_sheets) return true;
  return TitleTilesetLoading() && (SelectLayout_OfSet() != kSelectLayout_Ja || JaGraphics_On(kJaGfx_Intro));
}

void LanguageScreens_SelectSheets(bool on) {
  g_select_sheets = on;
}

int LanguageScreens_AssetLen(int slot, int orig_len) {
  bool host = slot >= 0 && slot < kLangAsset_Count && g_assets[slot].data != NULL && LanguageScreens_PieceOn(SlotPiece(slot));
  return host ? (int)g_assets[slot].size : orig_len;
}

static bool Store(Blob *slot, const void *data, int len) {
  uint8 *copy = NULL;
  if (len > 0) {
    if (data == NULL) return false;
    copy = (uint8 *)malloc((size_t)len);
    if (copy == NULL) return false;
    memcpy(copy, data, (size_t)len);
  }
  free(slot->data);
  slot->data = copy;
  slot->size = copy != NULL ? (uint32)len : 0;
  return true;
}

bool LanguageScreensAssets_Set(int id, const void *data, int len) {
  Blob *slot = NULL;
  if (id >= kAssetIdBase && id < kAssetIdBase + kLangAsset_Count) {
    slot = &g_assets[id - kAssetIdBase];
  } else if (id >= kPatchIdBase && id < kPatchIdBase + kLangSheetMax) {
    slot = &g_patches[id - kPatchIdBase];
  } else if (id >= kSheetIdBase && id < kSheetIdBase + 2 * kLangSheetMax) {
    slot = &g_sheets[(id - kSheetIdBase) / kLangSheetMax][(id - kSheetIdBase) % kLangSheetMax];
  }
  if (slot == NULL || len < 0 || !Store(slot, data, len)) return false;
  LanguageScreensAssets_Apply(LanguageScreens_On());
  return true;
}

void LanguageScreensAssets_Clear(void) {
  LanguageScreensAssets_Apply(false);
  for (int i = 0; i < kLangAsset_Count; i++) Store(&g_assets[i], NULL, 0);
  for (int kind = 0; kind < 2; kind++)
    for (int i = 0; i < kLangSheetMax; i++) Store(&g_sheets[kind][i], NULL, 0);
  for (int i = 0; i < kLangSheetMax; i++) {
    Store(&g_patches[i], NULL, 0);
    Store(&g_patched[i], NULL, 0);
  }
}
