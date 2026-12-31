/* @layer core-wasm-build @kind native */
// Asset loading, engine bring-up, save/load, and JS-driven input setters for
// the WASM build. Split out of emscripten_main.c; shares engine state via
// emscripten_internal.h. Die() lives in emscripten_main.c (declared in types.h).

#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <stdint.h>
#include <emscripten.h>

#include "snes/ppu.h"
#include "snes/dma.h"

#include "src/types.h"
#include "src/variables.h"
#include "src/zelda_rtl.h"
#include "src/config.h"
#include "src/assets.h"
#include "gba_alttp.h"
#include "src/overworld.h"
#include "src/util.h"
#include "src/spc_player.h"

#include "game_hooks.h"
#include "session_marks.h"
#include "traps/seed_traps.h"
#include "emscripten_internal.h"

// Assets (canonical definitions; declared extern in assets.h)
const uint8 *g_asset_ptrs[kNumberOfAssets];
uint32 g_asset_sizes[kNumberOfAssets];

// ---------------------------------------------------------------------------
// WASM-safe ZeldaInitialize, working around a ppu_init() signature mismatch.
// zelda_rtl.c calls ppu_init(NULL) but ppu.c declares ppu_init() with no args.
// In native C this is harmless; in WASM, mismatched call signatures trap.
// We provide our own ZeldaInitialize that calls ppu_init() correctly.
// ---------------------------------------------------------------------------
void WasmZeldaInitialize(void) {
  g_zenv.dma = dma_init(NULL);
  g_zenv.ppu = ppu_init();  // no args, matching the ppu.c definition
  g_zenv.ram = g_ram;
  g_zenv.sram = (uint8*)calloc(8192, 1);
  g_zenv.vram = g_zenv.ppu->vram;
  g_zenv.player = SpcPlayer_Create();
  SpcPlayer_Initialize(g_zenv.player);
  dma_reset(g_zenv.dma);
  ppu_reset(g_zenv.ppu);
}

// ---------------------------------------------------------------------------
// Asset loading
// ---------------------------------------------------------------------------
void LoadAssets(void) {
  size_t length = 0;
  uint8 *data = ReadWholeFile("assets/zelda3_assets.dat", &length);
  if (!data) {
    // Try without prefix
    data = ReadWholeFile("zelda3_assets.dat", &length);
  }
  if (!data) {
    Die("Failed to read zelda3_assets.dat. Place it in the assets/ directory.");
  }

  static const char kAssetsSig[] = { kAssets_Sig };

  if (length < 16 + 32 + 32 + 8 + kNumberOfAssets * 4 ||
      memcmp(data, kAssetsSig, 48) != 0 ||
      *(uint32 *)(data + 80) != kNumberOfAssets)
    Die("Invalid assets file");

  uint32 offset = 88 + kNumberOfAssets * 4 + *(uint32 *)(data + 84);

  for (size_t i = 0; i < kNumberOfAssets; i++) {
    uint32 size = *(uint32 *)(data + 88 + i * 4);
    offset = (offset + 3) & ~3;
    if ((uint64)offset + size > length)
      Die("Assets file corruption");
    g_asset_sizes[i] = size;
    g_asset_ptrs[i] = data + offset;
    offset += size;
  }

  // The optional GBA supplement is a second asset container concatenated after
  // the unchanged SNES container.
  if (offset + 88 + kGbaAlttpAssetCount * 4 <= length &&
      memcmp(data + offset, kAssetsSig, 16) == 0 &&
      *(uint32 *)(data + offset + 80) == kGbaAlttpAssetCount) {
    size_t base = offset;
    size_t supplement_offset = base + 88 + kGbaAlttpAssetCount * 4 + *(uint32 *)(data + base + 84);
    for (size_t i = 0; i < kGbaAlttpAssetCount; i++) {
      uint32 size = *(uint32 *)(data + base + 88 + i * 4);
      supplement_offset = (supplement_offset + 3) & ~3;
      if ((uint64)supplement_offset + size > length)
        Die("GBA ALttP supplement corruption");
      g_gba_alttp_asset_sizes[i] = size;
      g_gba_alttp_asset_ptrs[i] = data + supplement_offset;
      supplement_offset += size;
    }
    printf("[GBA ALttP] Loaded %d supplemental assets\n", kGbaAlttpAssetCount);
  } else if (offset < length) {
    printf("[GBA ALttP] Ignored trailing asset data at %u (%u bytes total)\n",
           (unsigned)offset, (unsigned)length);
  }
}

// Sheet overrides for assets 64 (kSprGfx) and 65 (kBgGfx), filled by the language screens hook.
static MemBlk g_sheet_override[2][kLangSheetMax];

void AssetSheet_SetOverride(int asset, int idx, const uint8 *p, uint32 size) {
  if (asset < 0 || asset > 1 || idx < 0 || idx >= kLangSheetMax) return;
  g_sheet_override[asset][idx] = (MemBlk) { p, p ? size : 0 };
}

const uint8 *AssetSheet_Baked(int asset, int idx) {
  if (asset < 0 || asset > 1 || g_asset_ptrs[64 + asset] == NULL) return NULL;
  return FindIndexInMemblk((MemBlk) { g_asset_ptrs[64 + asset], g_asset_sizes[64 + asset] }, idx).ptr;
}

MemBlk FindInAssetArray(int asset, int idx) {
  if ((asset == 64 || asset == 65) && idx >= 0 && idx < kLangSheetMax && g_sheet_override[asset - 64][idx].ptr != NULL &&
      LanguageScreens_SheetLive(asset - 64))
    return g_sheet_override[asset - 64][idx];
  MemBlk cut;
  if (GameHook_EasternSymbolSheet(asset, idx, &cut)) return cut;
  return FindIndexInMemblk((MemBlk) { g_asset_ptrs[asset], g_asset_sizes[asset] }, idx);
}

// ---------------------------------------------------------------------------
// Headless initialization: loads assets and initializes the game core without SDL.
// Used by Node.js scripts that only need grid building (no rendering/audio).
// Call with noInitialRun:true, then ccall('WasmInitHeadless') from JS.
// ---------------------------------------------------------------------------
EMSCRIPTEN_KEEPALIVE
int WasmInitHeadless(void) {
  LoadAssets();
  // The default dialogue language, so a probe sees real message text; main() picks the INI's.
  ZeldaSetLanguage(NULL);
  WasmZeldaInitialize();
  return 1;
}

// ---------------------------------------------------------------------------
// JS-driven input, called from JavaScript via ccall each frame
// ---------------------------------------------------------------------------
EMSCRIPTEN_KEEPALIVE
void WasmSetInput(int mask) {
  g_js_input_mode = true;
  g_input1_state = mask;
}

EMSCRIPTEN_KEEPALIVE
void WasmSetInputMode(int jsMode) {
  g_js_input_mode = jsMode ? true : false;
  if (!jsMode) g_input1_state = 0;
}

// ---------------------------------------------------------------------------
// WASM-exported save/load state functions (called from JS via ccall)
// ---------------------------------------------------------------------------
EMSCRIPTEN_KEEPALIVE
void WasmSaveState(int slot) {
  SaveLoadSlot(kSaveLoad_Save, slot);
  printf("*** Save state: slot %d\n", slot);
}

EMSCRIPTEN_KEEPALIVE
void WasmLoadState(int slot) {
  SaveLoadSlot(kSaveLoad_Load, slot);
  // What was under way before the load does not belong to the game that begins now.
  SessionMarks_Reset();
  // Save states carry a baked overworld tilemap. Reconcile only the optional
  // GBA entrance after restoring WRAM; the vanilla Pyramid event remains intact.
  if (GbaAlttp_IsAvailable() && !player_is_indoors && BYTE(overworld_screen_index) == 0x5b)
    GbaAlttp_ApplyPyramidEntrance();
  // A snapshot taken before the extra dungeon's per-room save block was written can carry every
  // room marked finished, which is how a boss came back dead in a room nobody had cleared.
  GbaAlttp_SanitizeSaveBank();
  // A snapshot carries the palette buffers that were live when it was recorded, so a state saved
  // under a different sheet reinstates that sheet's colors, and the selected one would sit unused in
  // the assets until some in-game event happened to reload gear palettes. Re-push it here.
  if (PlayerSprite_HasCustom())
    PlayerSprite_RefreshPalette();
  // Likewise the language assets and the HUD tiles: the state restores the gate words, which the
  // next frame's sync leaves alone when they match the wanted ones, so the assets are chosen again
  // here against them, and a state saved under another set carries that one's HUD tiles, which the
  // pause words of the selected one would name wrongly (LanguageScreensAssets_Apply refreshes them).
  LanguageScreensAssets_Apply(LanguageScreens_On());
  SelectLayout_ReopenAfterLoad();
  SeedTraps_StateLoaded();
  GameHook_FluidForget();
  printf("*** Load state: slot %d\n", slot);
}

// Swap the player sprite sheet mid-session from a .zspr the renderer wrote to MEMFS. Pushes the new
// palette live, so the change shows without rebooting the core. Returns 0 and leaves the assets alone
// if the file is missing or malformed.
EMSCRIPTEN_KEEPALIVE
int WasmApplyPlayerSpriteFile(const char *path) {
  size_t length = 0;
  uint8 *file = path ? ReadWholeFile(path, &length) : NULL;
  if (file == NULL) {
    printf("[PlayerSprite] Could not read %s\n", path ? path : "(null)");
    return 0;
  }
  int ok = PlayerSprite_Apply(file, length, true) ? 1 : 0;
  free(file);
  return ok;
}

EMSCRIPTEN_KEEPALIVE
void WasmSaveSram(void) {
  ZeldaWriteSram();
}

EMSCRIPTEN_KEEPALIVE
void WasmLoadSram(void) {
  ZeldaReadSram();
}
