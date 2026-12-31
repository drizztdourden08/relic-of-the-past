#include "nmi.h"
#include "zelda_rtl.h"
#include "variables.h"
#include "messaging.h"
#include "hud.h"
#include "snes/snes_regs.h"
#include "snes/ppu.h"
#include "assets.h"
#include "audio.h"
#include "game_hooks.h"
#include "handheld/menus.h"
#include "gba_alttp.h"
#include "other_players.h"

// ---------------------------------------------------------------------------
// HUD tile value arrays for per-component hiding.
// Each array lists the tile values (uint16 tilemap entries) that belong
// to a specific HUD component. When a component's bit is set in
// g_hud_hide_mask, any buffer entry matching one of its values gets
// replaced with 0x207f (transparent) during the NMI VRAM copy.
// ---------------------------------------------------------------------------

// Magic meter frame tiles (from kHudTilemapLeftPart)
static const uint16 kHudTiles_Magic[] = {
  0x2850, 0xa856, 0x2852, 0x285b, 0x285c, // row 0
  0x2854, 0x2858, 0x285d,                  // rows 1-2 borders
  0x304e, 0x305e,                          // rows 2-4 fill background
  0x2859, 0xa85b, 0xa85c,                  // row 3 bottom border
  0x6854,                                  // row 4
  0xa850, 0x2856, 0xe850,                  // row 5 bottom cap
  // 1/2 magic label
  0x28F7, 0x2851, 0x28FA,
  // Magic fill levels (kUpdateMagicPowerTilemap)
  0x3cf5, 0x3c5f, 0x3c4c, 0x3c4d, 0x3c4e, 0x3c5e,
};
#define kHudTiles_Magic_Count (sizeof(kHudTiles_Magic) / sizeof(kHudTiles_Magic[0]))

// Item box: matched by POSITION, not by value. The icon is one of ~100 2x2 quads
// drawn by Hud_DrawItem, and several of their tiles (0x20f5, 0x24f5) double as plain
// background elsewhere — a value list would both miss icons and hit non-icons. The
// box occupies four fixed slots, so anything drawn there is the icon by definition.
// See kHudItemBoxPositions below.

// "— LIFE —" text tiles (from kHudTilemapRightPart row 0)
// Plus heart tiles (full, half, empty container)
static const uint16 kHudTiles_Life[] = {
  0x288b, 0x288f, 0x24ab, 0x24ac, 0x688f, 0x688b, // LIFE text
  0x24A2, 0x24A1, 0x24A0, // heart: full, half, empty
  0x24A3, 0x24A4,         // heart refill animation frames (kAnimHeartPartial)
};
#define kHudTiles_Life_Count (sizeof(kHudTiles_Life) / sizeof(kHudTiles_Life[0]))

// Counter area tiles (rupees/bombs/arrows/keys icons + digits)
static const uint16 kHudTiles_Counters[] = {
  // Static background icons (from kHudInventoryBg)
  0x3ca8, 0x2c88, 0x2c89, 0x20a7, 0x20a9, 0x2871,
  // Bow slot indicators
  0x2486, 0x2487,
  // Digits 0-9 in normal palette. Hud_IntToDecimal (hud.c) hands back digit + 0x90 and
  // Hud_Update_Inventory ORs that into the base tile, so a drawn digit is base | 0x9d,
  // never base | 0x0d — the blank below is the same form with 0x7f.
  0x2490, 0x2491, 0x2492, 0x2493, 0x2494,
  0x2495, 0x2496, 0x2497, 0x2498, 0x2499,
  // Digits 0-9 in yellow (max reached) palette
  0x3490, 0x3491, 0x3492, 0x3493, 0x3494,
  0x3495, 0x3496, 0x3497, 0x3498, 0x3499,
  // Blank digit
  0x247f,
};
#define kHudTiles_Counters_Count (sizeof(kHudTiles_Counters) / sizeof(kHudTiles_Counters[0]))

// Item box known positions (HUDXY(5,1), HUDXY(6,1), HUDXY(5,2), HUDXY(6,2))
static const uint8 kHudItemBoxPositions[] = { 37, 38, 69, 70 };

// Two things the value lists above deliberately do NOT carry, both verified against a live
// hud_tile_indices_buffer dump rather than read off the source tables:
//   - 0x2871 appears in the left-part tilemap at the meter's interior AND as the small-key
//     icon in the counter row. It is not in kHudTiles_Magic because Hud_Update_Magic always
//     overwrites that cell with a fill-level tile inside the same Hud_Rebuild call, so the
//     value only ever reaches the buffer at a counter position. Adding it to the magic list
//     would make hiding the counters erase a meter tile.
//   - The floor / super-bomb indicator (Hud_FloorIndicator, positions 121/122/153/154) has no
//     category of its own, so only HUD_HIDE_ALL removes it.
// Check if a tile value should be hidden given the active mask.
static bool Nmi_ShouldHideTile(uint16 tile, int position) {
  if (tile == 0x207f)
    return false; // already transparent
  if (g_hud_hide_mask == HUD_HIDE_ALL)
    return true;  // fast path: hide everything
  if (g_hud_hide_mask & HUD_HIDE_MAGIC) {
    for (int i = 0; i < (int)kHudTiles_Magic_Count; i++)
      if (tile == kHudTiles_Magic[i]) return true;
  }
  if (g_hud_hide_mask & HUD_HIDE_ITEM) {
    // Item box: match by position (too many possible item tile values)
    for (int i = 0; i < 4; i++)
      if (position == kHudItemBoxPositions[i]) return true;
  }
  if (g_hud_hide_mask & HUD_HIDE_LIFE) {
    for (int i = 0; i < (int)kHudTiles_Life_Count; i++)
      if (tile == kHudTiles_Life[i]) return true;
  }
  if (g_hud_hide_mask & HUD_HIDE_COUNTERS) {
    for (int i = 0; i < (int)kHudTiles_Counters_Count; i++)
      if (tile == kHudTiles_Counters[i]) return true;
  }
  return false;
}
// ---------------------------------------------------------------------------

// ---------------------------------------------------------------------------
// Pause menu tile value arrays for per-component hiding.
// Same pattern as HUD: each array lists tile values belonging to a
// category. When the corresponding bit is set in g_pause_hide_mask,
// matching tiles in the NMI_UploadTilemap buffer are replaced with 0x207f.
// ---------------------------------------------------------------------------

// Border tiles from Hud_DrawBox — corners, h-edges, v-edges with all
// palette/flip variants. Palettes used: 1 (abilities), 2 (equipment/progress),
// 3 (X items), 4 (L/R items), 7 (Y items).
static const uint16 kPauseTiles_Borders[] = {
  // Palette 1 (abilities box)
  0x24FB, 0x64FB, 0xA4FB, 0xE4FB,  // corners (TL, TR, BL, BR)
  0x24FC, 0x64FC,                    // v-edges (left, right)
  0x24F9, 0xA4F9,                    // h-edges (top, bottom)
  // Palette 2 (equipment, progress, selected item, bottle menu)
  0x28FB, 0x68FB, 0xA8FB, 0xE8FB,
  0x28FC, 0x68FC,
  0x28F9, 0xA8F9,
  // Palette 3 (X button items)
  0x2CFB, 0x6CFB, 0xACFB, 0xECFB,
  0x2CFC, 0x6CFC,
  0x2CF9, 0xACF9,
  // Palette 4 (L/R button items)
  0x30FB, 0x70FB, 0xB0FB, 0xF0FB,
  0x30FC, 0x70FC,
  0x30F9, 0xB0F9,
  // Palette 7 (Y button items)
  0x3CFB, 0x7CFB, 0xBCFB, 0xFCFB,
  0x3CFC, 0x7CFC,
  0x3CF9, 0xBCF9,
};
#define kPauseTiles_Borders_Count (sizeof(kPauseTiles_Borders) / sizeof(kPauseTiles_Borders[0]))

// Background fill tiles — the solid black interior of every box
static const uint16 kPauseTiles_Fill[] = {
  0x24F5,  // main fill (pal 1)
  0x2CF5,  // ability box fill (pal 3)
  0x20F5,  // empty item slot (pal 0)
};
#define kPauseTiles_Fill_Count (sizeof(kPauseTiles_Fill) / sizeof(kPauseTiles_Fill[0]))

// All item icon tiles — every possible 2x2 item graphic from all
// kHudItem* arrays. Covers inventory grid, equipment, abilities,
// dungeon items, bottles, heart pieces.
static const uint16 kPauseTiles_Items[] = {
  // Bottles (empty, mushroom, potion variants, bee, faerie, good bee)
  0x2044, 0x2045, 0x2046, 0x2047,
  0x2837, 0x2838, 0x2839, 0x283a,
  0x2cc3, 0x2cd3,
  0x24d2, 0x64d2, 0x24e2, 0x24e3,
  0x3cd2, 0x7cd2, 0x3ce2, 0x3ce3,
  0x2cd2, 0x6cd2, 0x2ce2, 0x2ce3,
  0x2855, 0x6855, 0x2c57, 0x2c5a,
  // Bow (all levels)
  0x28ba, 0x28bb, 0x28cb, 0x28e8, 0x28e9,
  0x284a, 0x2849, 0x24ca,
  // Boomerang (blue, red)
  0x2cb8, 0x2cb9, 0x2cc9,
  0x24b8, 0x24b9, 0x24c9,
  // Hookshot
  0x24f6, 0x24c0,
  // Bombs
  0x2cb2, 0x2cb3, 0x2cc2, 0x6cc2,
  // Mushroom / Magic Powder
  0x2444, 0x2445, 0x2446, 0x2447,
  0x203b, 0x203c, 0x203d, 0x203e,
  // Fire Rod
  0x24b0, 0x24b1, 0x24c1,
  // Ice Rod
  0x2cb0, 0x2cbe, 0x2cc0, 0x2cc1,
  // Bombos
  0x287d, 0x287e, 0xe87e, 0xe87d,
  // Ether
  0x2876, 0x2877, 0xe877, 0xe876,
  // Quake
  0x2866, 0x2867, 0xe867, 0xe866,
  // Lamp/Torch
  0x24bc, 0x24bd, 0x24cc, 0x24cd,
  // Hammer
  0x20b6, 0x20b7, 0x20c6, 0x20c7,
  // Flute (shovel, flute variants)
  0x20d0, 0x20d1, 0x20e0, 0x20e1,
  0x2cd4, 0x2cd5, 0x2ce4, 0x2ce5,
  // Bug Net
  0x3c40, 0x3c41, 0x2842, 0x3c43,
  // Book of Mudora
  0x3ca5, 0x3ca6, 0x3cd8, 0x3cd9,
  // Cane of Somaria
  0x24dc, 0x24dd, 0x24ec, 0x24ed,
  // Cane of Byrna
  0x2cdc, 0x2cdd, 0x2cec, 0x2ced,
  // Magic Cape
  0x24b4, 0x24b5, 0x24c4, 0x24c5,
  // Magic Mirror (all states)
  0x28de, 0x28df, 0x28ee, 0x28ef,
  0x2c62, 0x2c63, 0x2c72, 0x2c73,
  0x2886, 0x2887, 0x2888, 0x2889,
  // Gloves (power, titan)
  0x2130, 0x2131, 0x2140, 0x2141,
  0x28da, 0x28db, 0x28ea, 0x28eb,
  // Pegasus Boots
  0x3429, 0x342a, 0x342b, 0x342c,
  // Flippers
  0x2c9a, 0x2c9b, 0x2c9d, 0x2c9e,
  // Moon Pearl
  0x2433, 0x2434, 0x2435, 0x2436,
  // Swords (fighter, master, tempered, gold)
  0x2c64, 0x2cce, 0x2c75, 0x3d25,
  0x2c8a, 0x2c65, 0x2474, 0x3d26,
  0x248a, 0x2465, 0x3c74, 0x2d48,
  0x288a, 0x2865, 0x2c74, 0x2d39,
  // Shields (fighter, fire, mirror)
  0x2cfd, 0x6cfd, 0x2cfe, 0x6cfe,
  0x34ff, 0x74ff, 0x349f, 0x749f,
  0x2880, 0x2881, 0x288d, 0x288e,
  // Armor (green, blue, red)
  0x3c68, 0x7c68, 0x3c78, 0x7c78,
  0x2c68, 0x6c68, 0x2c78, 0x6c78,
  0x2468, 0x6468, 0x2478, 0x6478,
  // Heart Pieces (1/4, 2/4, 3/4)
  0x2484, 0x6484, 0x2485, 0x6485,
  0x24ad, 0x64ad, 0x24ae,
  // Palace Big Key / Crystal
  0x28d6, 0x68d6, 0x28e6, 0x28e7,
  0x354b, 0x354c, 0x354d, 0x354e,
  // Dungeon Compass
  0x24bf, 0x64bf, 0x2ccf, 0x6ccf,
};
#define kPauseTiles_Items_Count (sizeof(kPauseTiles_Items) / sizeof(kPauseTiles_Items[0]))

// Progress icons — pendants and crystals (labels + icons)
static const uint16 kPauseTiles_Progress[] = {
  // Pendant label "PENDA" (from kProgressIconPendantsBg)
  0x2521, 0x2522, 0x2523, 0x2524, 0x253F,
  // Crystal label "CRYST"
  0x252F, 0x2534, 0x2535, 0x2536, 0x2537,
  // Empty pendant placeholders (pal 0)
  0x213B, 0x213C, 0x213D, 0x213E,
  // Empty pendant highlighted (pal 4)
  0x313B, 0x313C, 0x313D, 0x313E,
  // Pendant of Power (red, pal 1)
  0x252B, 0x252C, 0x252D, 0x252E,
  // Pendant of Wisdom (blue, pal 3)
  0x2D2B, 0x2D2C, 0x2D2D, 0x2D2E,
  // Pendant of Courage (green, pal 7)
  0x3D2B, 0x3D2C, 0x3D2D, 0x3D2E,
  // Empty crystal slots (pal 4)
  0x3146, 0x3147,
  // Filled crystal (pal 3)
  0x2D44, 0x2D45,
};
#define kPauseTiles_Progress_Count (sizeof(kPauseTiles_Progress) / sizeof(kPauseTiles_Progress[0]))

// Text tiles — item names, ability labels, equipment headers.
// Covers the pal-1 alphabet (a-z), pal-3 ability alphabet, digits,
// graphic text tiles, and section label tiles.
static const uint16 kPauseTiles_Text[] = {
  // Item name alphabet (pal 1): a-z + dash
  0x2550, 0x2551, 0x2552, 0x2553, 0x2554, 0x2555, 0x2556, 0x2557,
  0x2558, 0x2559, 0x255a, 0x255b, 0x255c, 0x255d, 0x255e, 0x255f,
  0x2560, 0x2561, 0x2562, 0x2563, 0x2564, 0x2565, 0x2566, 0x2567,
  0x2568, 0x2569, 0x256a,
  // Bow/item graphic text tiles (pal 1)
  0x256b, 0x256c, 0x256e, 0x256f,
  0x2570, 0x2571, 0x2572, 0x2573, 0x2574, 0x2575, 0x2576, 0x2577,
  0x2578, 0x2579, 0x257a, 0x257b, 0x257c, 0x257d, 0x257e, 0x257f,
  // Digits in item text (pal 1)
  0x2400, 0x2401, 0x2402, 0x2403, 0x2404,
  0x2405, 0x2406, 0x2407, 0x2408, 0x2409,
  // Ability text alphabet (pal 3): a-z subset + level numbers
  0x2D50, 0x2D51, 0x2D52, 0x2D53, 0x2D54, 0x2D55, 0x2D56, 0x2D57,
  0x2D58, 0x2D59, 0x2D5A, 0x2D5B, 0x2D5C, 0x2D5D, 0x2D5E, 0x2D5F,
  0x2D60, 0x2D61, 0x2D62, 0x2D63, 0x2D64, 0x2D65, 0x2D66,
  0x2D27, 0x2D28, 0x2D29,  // gloves "1", "2", "3"
  // Ability misc (pal 3)
  0x2C2E,  // middle dot
  0x2C01, 0x2C18, 0x2C28,  // "A" "X" "0x28" graphics in ability row 7
  // Equipment header tiles "EQUIP"
  0x2479, 0x247A, 0x247B, 0x247C, 0x248C,
  // Dungeon items header "D.ITEMS" — the last two tiles are the same pair the item-grid
  // section marker uses, so they also appear in kPauseTiles_UI.
  0x2469, 0x246A, 0x246B, 0x246C, 0x246D, 0x246E, 0x246F,
};
#define kPauseTiles_Text_Count (sizeof(kPauseTiles_Text) / sizeof(kPauseTiles_Text[0]))

// UI elements — button letters, section markers, separator, flashing circle.
static const uint16 kPauseTiles_UI[] = {
  // Y button letter (pal 7)
  0x3CF0, 0x3CF1,
  // X button letter (pal 3)
  0x2CF0, 0xACF0,
  // L button letter (pal 4)
  0x300E, 0x300F,
  // R button letter (pal 4)
  0x300C, 0x300D,
  // A button (abilities section)
  0xA4F0, 0x24F2,
  // Section header markers (item grid "USE", abilities "DO")
  0x246E, 0x246F, 0x2482, 0x2483,
  // Equipment separator dots
  0x28D7,
  // Flashing selection circle — pal 7 (Y)
  0x3C61, 0x7C61, 0x3C70, 0x7C70, 0xBC70, 0xFC70, 0xBC61, 0xFC61,
  0x3C60, 0x7C60, 0xFC60, 0xBC60,
  // Flashing selection circle — pal 3 (X)
  0x2C61, 0x6C61, 0x2C70, 0x6C70, 0xAC70, 0xEC70, 0xAC61, 0xEC61,
  0x2C60, 0x6C60, 0xEC60, 0xAC60,
  // Flashing selection circle — pal 4 (L/R)
  0x3061, 0x7061, 0x3070, 0x7070, 0xB070, 0xF070, 0xB061, 0xF061,
  0x3060, 0x7060, 0xF060, 0xB060,
};
#define kPauseTiles_UI_Count (sizeof(kPauseTiles_UI) / sizeof(kPauseTiles_UI[0]))

// Check if a tile value should be hidden given the active pause mask.
static bool Nmi_ShouldHidePauseTile(uint16 tile) {
  if (tile == 0x207f)
    return false;
  if (g_pause_hide_mask == PAUSE_HIDE_ALL)
    return true;  // fast path: hide everything
  if (g_pause_hide_mask & PAUSE_HIDE_BORDERS) {
    for (int i = 0; i < (int)kPauseTiles_Borders_Count; i++)
      if (tile == kPauseTiles_Borders[i]) return true;
  }
  if (g_pause_hide_mask & PAUSE_HIDE_FILL) {
    for (int i = 0; i < (int)kPauseTiles_Fill_Count; i++)
      if (tile == kPauseTiles_Fill[i]) return true;
  }
  if (g_pause_hide_mask & PAUSE_HIDE_ITEMS) {
    for (int i = 0; i < (int)kPauseTiles_Items_Count; i++)
      if (tile == kPauseTiles_Items[i]) return true;
  }
  if (g_pause_hide_mask & PAUSE_HIDE_PROGRESS) {
    for (int i = 0; i < (int)kPauseTiles_Progress_Count; i++)
      if (tile == kPauseTiles_Progress[i]) return true;
  }
  if (g_pause_hide_mask & PAUSE_HIDE_TEXT) {
    for (int i = 0; i < (int)kPauseTiles_Text_Count; i++)
      if (tile == kPauseTiles_Text[i]) return true;
  }
  if (g_pause_hide_mask & PAUSE_HIDE_UI) {
    for (int i = 0; i < (int)kPauseTiles_UI_Count; i++)
      if (tile == kPauseTiles_UI[i]) return true;
  }
  return false;
}
// ---------------------------------------------------------------------------

static const uint8 kNmiVramAddrs[] = {
  0, 0, 4, 8, 12, 8, 12, 0, 4, 0, 8, 4, 12, 4, 12, 0,
  8, 16, 20, 24, 28, 24, 28, 16, 20, 16, 24, 20, 28, 20, 28, 16,
  24, 96, 104,
};
static PlayerHandlerFunc *const kNmiSubroutines[25] = {
  &NMI_UploadTilemap_doNothing,
  &NMI_UploadTilemap,
  &NMI_UploadBG3Text,
  &NMI_UpdateOWScroll,
  &NMI_UpdateSubscreenOverlay,
  &NMI_UpdateBG1Wall,
  &NMI_TileMapNothing,
  &NMI_UpdateLoadLightWorldMap,
  &NMI_UpdateBG2Left,
  &NMI_UpdateBGChar3and4,
  &NMI_UpdateBGChar5and6,
  &NMI_UpdateBGCharHalf,
  &NMI_UploadSubscreenOverlayLatter,
  &NMI_UploadSubscreenOverlayFormer,
  &NMI_UpdateBGChar0,
  &NMI_UpdateBGChar1,
  &NMI_UpdateBGChar2,
  &NMI_UpdateBGChar3,
  &NMI_UpdateObjChar0,
  &NMI_UpdateObjChar2,
  &NMI_UpdateObjChar3,
  &NMI_UploadDarkWorldMap,
  &NMI_UploadGameOverText,
  &NMI_UpdatePegTiles,
  &NMI_UpdateStarTiles,
};
void NMI_UploadSubscreenOverlayFormer() {
  NMI_HandleArbitraryTileMap(&g_ram[0x12000], 0, 0x40);
}

void NMI_UploadSubscreenOverlayLatter() {
  NMI_HandleArbitraryTileMap(&g_ram[0x13000], 0x40, 0x80);
}

static void CopyToVram(uint32 dstv, const uint8 *src, int len) {
  memcpy(&g_zenv.vram[dstv], src, len);
}

static void CopyToVramVertical(uint32 dstv, const uint8 *src, int len) {
  assert(!(len & 1));
  uint16 *dst = &g_zenv.vram[dstv];
  for (int i = 0, i_end = len >> 1; i < i_end; i++, dst += 32, src += 2)
    *dst = WORD(*src);
}

static void CopyToVramLow(const uint8 *src, uint32 addr, int num) {
  uint16 *dst = &g_zenv.vram[addr];
  for (int i = 0; i < num; i++)
    dst[i] = (dst[i] & ~0xff) | src[i];
}

void WritePpuRegisters() {
  zelda_ppu_write(W12SEL, W12SEL_copy);
  zelda_ppu_write(W34SEL, W34SEL_copy);
  zelda_ppu_write(WOBJSEL, WOBJSEL_copy);
  zelda_ppu_write(CGWSEL, CGWSEL_copy);
  zelda_ppu_write(CGADSUB, CGADSUB_copy);
  zelda_ppu_write(COLDATA, COLDATA_copy0);
  zelda_ppu_write(COLDATA, COLDATA_copy1);
  zelda_ppu_write(COLDATA, COLDATA_copy2);
  zelda_ppu_write(TM, TM_copy);
  zelda_ppu_write(TS, TS_copy);
  zelda_ppu_write(TMW, TMW_copy);
  zelda_ppu_write(TSW, TSW_copy);
  zelda_ppu_write(BG1HOFS, BG1HOFS_copy);
  zelda_ppu_write(BG1HOFS, BG1HOFS_copy >> 8);
  zelda_ppu_write(BG1VOFS, BG1VOFS_copy);
  zelda_ppu_write(BG1VOFS, BG1VOFS_copy >> 8);
  zelda_ppu_write(BG2HOFS, BG2HOFS_copy);
  zelda_ppu_write(BG2HOFS, BG2HOFS_copy >> 8);
  zelda_ppu_write(BG2VOFS, BG2VOFS_copy);
  zelda_ppu_write(BG2VOFS, BG2VOFS_copy >> 8);
  zelda_ppu_write(BG3HOFS, BG3HOFS_copy2);
  zelda_ppu_write(BG3HOFS, BG3HOFS_copy2 >> 8);
  zelda_ppu_write(BG3VOFS, BG3VOFS_copy2);
  zelda_ppu_write(BG3VOFS, BG3VOFS_copy2 >> 8);
  zelda_ppu_write(INIDISP, INIDISP_copy);
  zelda_ppu_write(MOSAIC, MOSAIC_copy);
  zelda_ppu_write(BGMODE, BGMODE_copy);
  if ((BGMODE_copy & 7) == 7) {
    zelda_ppu_write(M7B, 0);
    zelda_ppu_write(M7B, 0);
    zelda_ppu_write(M7C, 0);
    zelda_ppu_write(M7C, 0);
    zelda_ppu_write(M7X, M7X_copy);
    zelda_ppu_write(M7X, M7X_copy >> 8);
    zelda_ppu_write(M7Y, M7Y_copy);
    zelda_ppu_write(M7Y, M7Y_copy >> 8);
  }
  zelda_ppu_write(BG12NBA, 0x22);
  zelda_ppu_write(BG34NBA, 7);
}

static void Interrupt_NMI_AudioParts_Locked() {
  if (music_control == 0) {
//    if (zelda_apu_read(APUI00) == last_music_control)
//      zelda_apu_write(APUI00, 0);
    // Zelda causes unwanted music change when going in a portal. last_music_control doesn't hold the 
    // song but the last applied effect
  } else if (!ZeldaIsPlayingMusicTrackWithBug(music_control)) {
    last_music_control = music_control;
    ZeldaPlayMsuAudioTrack(music_control);
    if (music_control < 0xf2)
      music_unk1 = music_control;
    music_control = 0;
  }

  if (sound_effect_ambient == 0) {
    if (zelda_apu_read(APUI01) == sound_effect_ambient_last)
      zelda_apu_write(APUI01, 0);
  } else {
    sound_effect_ambient_last = sound_effect_ambient;
    if (!GameHook_Sound(kSoundChannel_Ambient, sound_effect_ambient))
      zelda_apu_write(APUI01, sound_effect_ambient);
    sound_effect_ambient = 0;
  }
  if (!GameHook_Sound(kSoundChannel_Sfx1, sound_effect_1))
    zelda_apu_write(APUI02, sound_effect_1);
  if (!GameHook_Sound(kSoundChannel_Sfx2, sound_effect_2))
    zelda_apu_write(APUI03, sound_effect_2);
  sound_effect_1 = 0;
  sound_effect_2 = 0;

}

void Interrupt_NMI(uint16 joypad_input) {  // 8080c9

  Interrupt_NMI_AudioParts_Locked();

  if (!nmi_boolean) {
    nmi_boolean = true;
    NMI_DoUpdates();
    NMI_ReadJoypads(joypad_input);
  }

  if (is_nmi_thread_active) {
    NMI_UpdateIRQGFX();
    thread_other_stack = (thread_other_stack != 0x1f31) ? 0x1f31 : 0x1f2;
  }
  WritePpuRegisters();
}

void NMI_ReadJoypads(uint16 joypad_input) {  // 8083d1
  uint16 both = joypad_input;
  uint16 reversed = 0;
  for (int i = 0; i < 16; i++, both >>= 1)
    reversed = reversed * 2 + (both & 1);
  uint8 r0 = reversed;
  uint8 r1 = GameHook_TrapPad(reversed >> 8);

  joypad1L_last = r0;
  filtered_joypad_L = (r0 ^ joypad1L_last2) & r0;
  joypad1L_last2 = r0;

  joypad1H_last = r1;
  filtered_joypad_H = (r1 ^ joypad1H_last2) & r1;
  joypad1H_last2 = r1;
}

void NMI_DoUpdates() {  // 8089e0
  GameHook_PlayerUploaded(!nmi_disable_core_updates);
  if (!nmi_disable_core_updates) {
    memcpy(&g_zenv.vram[0x4100], &kLinkGraphics[dma_source_addr_0 - 0x8000], 0x40);
    memcpy(&g_zenv.vram[0x4120], &kLinkGraphics[dma_source_addr_1 - 0x8000], 0x40);
    memcpy(&g_zenv.vram[0x4140], &kLinkGraphics[dma_source_addr_2 - 0x8000], 0x20);

    memcpy(&g_zenv.vram[0x4000], &kLinkGraphics[dma_source_addr_3 - 0x8000], 0x40);
    memcpy(&g_zenv.vram[0x4020], &kLinkGraphics[dma_source_addr_4 - 0x8000], 0x40);
    memcpy(&g_zenv.vram[0x4040], &kLinkGraphics[dma_source_addr_5 - 0x8000], 0x20);

    memcpy(&g_zenv.vram[0x4050], &g_ram[dma_source_addr_6], 0x40);
    memcpy(&g_zenv.vram[0x4070], &g_ram[dma_source_addr_7], 0x40);
    memcpy(&g_zenv.vram[0x4090], &g_ram[dma_source_addr_8], 0x40);
    memcpy(&g_zenv.vram[0x40b0], &g_ram[dma_source_addr_9], 0x20);
    memcpy(&g_zenv.vram[0x40c0], &g_ram[dma_source_addr_10], 0x40);
    memcpy(&g_zenv.vram[0x4150], &g_ram[dma_source_addr_11], 0x40);
    memcpy(&g_zenv.vram[0x4170], &g_ram[dma_source_addr_12], 0x40);
    memcpy(&g_zenv.vram[0x4190], &g_ram[dma_source_addr_13], 0x40);
    memcpy(&g_zenv.vram[0x41b0], &g_ram[dma_source_addr_14], 0x20);
    memcpy(&g_zenv.vram[0x41c0], &g_ram[dma_source_addr_15], 0x40);
    memcpy(&g_zenv.vram[0x4200], &g_ram[dma_source_addr_16], 0x40);
    memcpy(&g_zenv.vram[0x4220], &g_ram[dma_source_addr_17], 0x40);
    memcpy(&g_zenv.vram[0x4240], &g_ram[0xbd40], 0x40);
    memcpy(&g_zenv.vram[0x4300], &g_ram[dma_source_addr_18], 0x40);
    memcpy(&g_zenv.vram[0x4320], &g_ram[dma_source_addr_19], 0x40);
    memcpy(&g_zenv.vram[0x4340], &g_ram[0xbd80], 0x40);

    if (GameHook_DuckPictureWanted(BYTE(flag_travel_bird))) {
      memcpy(&g_zenv.vram[0x40e0], &g_ram[dma_source_addr_20], 0x40);
      memcpy(&g_zenv.vram[0x41e0], &g_ram[dma_source_addr_21], 0x40);
    }

    memcpy(&g_zenv.vram[animated_tile_vram_addr], &g_ram[animated_tile_data_src], 0x400);
    GbaAlttp_BasketTilesUploaded();
  }

  if (flag_update_hud_in_nmi) {
    uint16 *dst = &g_zenv.vram[word_7E0219];
    if (g_hud_hide_mask) {
      for (int i = 0; i < 165; i++)
        dst[i] = Nmi_ShouldHideTile(hud_tile_indices_buffer[i], i) ? 0x207f : hud_tile_indices_buffer[i];
    } else {
      memcpy(dst, hud_tile_indices_buffer, 165 * sizeof(uint16));
    }
    GameHook_HudUploaded(dst);
  }

  if (flag_update_cgram_in_nmi) {
    memcpy(g_zenv.ppu->cgram, main_palette_buffer, 0x200);
  }

  flag_update_hud_in_nmi = 0;
  flag_update_cgram_in_nmi = 0;

  memcpy(g_zenv.ppu->oam, &g_ram[0x800], 0x220);

  if (nmi_load_bg_from_vram) {
    const uint8 *p;
    switch (nmi_load_bg_from_vram) {
    case 1: p = g_ram + 0x1002; break;
    case 2: p = g_ram + 0x1000; break;
    case 3: p = kBgTilemap_0; break;
    case 4: p = g_ram + 0x21b; break;
    case 5: p = kBgTilemap_1; break;
    case 6: p = kBgTilemap_2; break;
    case 7: p = kBgTilemap_3; break;
    case 8: p = kBgTilemap_4; break;
    case 9: p = kBgTilemap_5; break;
    default: assert(0);
    }
    HandleStripes14(GameHook_SelectStripes(p, nmi_load_bg_from_vram));
    if (nmi_load_bg_from_vram == 1)
      vram_upload_offset = 0;
    nmi_load_bg_from_vram = 0;
  }

  if (nmi_update_tilemap_dst) {
    memcpy(&g_zenv.vram[nmi_update_tilemap_dst * 256], &g_ram[0x10000 + nmi_update_tilemap_src], 0x200);
    nmi_update_tilemap_dst = 0;
  }

  if (nmi_copy_packets_flag) {
    uint8 *p = (uint8 *)uvram.data;
    do {
      int dst = WORD(p[0]);
      int vmain = p[2];
      int len = p[3];
      p += 4;
      if (vmain == 0x80) {
        // plain copy
        memcpy(&g_zenv.vram[dst], p, len);
      } else if (vmain == 0x81) {
        // copy with other increment
        assert((len & 1) == 0);
        uint16 *dp = &g_zenv.vram[dst];
        for (int i = 0; i < len; i += 2, dp += 32)
          *dp = WORD(p[i]);
      } else {
        assert(0);
      }
      p += len;
    } while (WORD(p[0]) != 0xffff);
    nmi_copy_packets_flag = 0;
    nmi_disable_core_updates = 0;
  }

  int idx = nmi_subroutine_index;
  nmi_subroutine_index = 0;
  kNmiSubroutines[idx]();
}

void NMI_UploadTilemap() {  // 808cb0
  uint16 *dst = &g_zenv.vram[kNmiVramAddrs[BYTE(nmi_load_target_addr)] << 8];
  uint16 *src = (uint16 *)&g_ram[0x1000];

  if (g_pause_hide_mask && BYTE(nmi_load_target_addr) == 0x22) {
    for (int i = 0; i < 0x400; i++)
      dst[i] = Nmi_ShouldHidePauseTile(src[i]) ? 0x207f : src[i];
  } else {
    memcpy(dst, src, 0x800);
  }
  GameHook_TilemapUploaded(dst);

  *(uint16 *)&g_ram[0x1000] = 0;
  nmi_disable_core_updates = 0;
}

void NMI_UploadTilemap_doNothing() {  // 808ce3
}

void NMI_UploadBG3Text() {  // 808ce4
  memcpy(&g_zenv.vram[0x7c00], &g_ram[0x10000], 0x7e0);
  nmi_disable_core_updates = 0;
}

void NMI_UpdateOWScroll() {  // 808d13
  uint8 *src = (uint8 *)uvram.data;
  int f = WORD(src[0]);
  int step = (f & 0x8000) ? 32 : 1;
  int len = f & 0x3fff;
  src += 2;
  do {
    uint16 *dst = &g_zenv.vram[WORD(src[0])];
    src += 2;
    for (int i = 0, i_end = len >> 1; i < i_end; i++, dst += step, src += 2)
      *dst = WORD(*src);
  } while (!(src[1] & 0x80));
  nmi_disable_core_updates = 0;
}

void NMI_UpdateSubscreenOverlay() {  // 808d62
  NMI_HandleArbitraryTileMap(&g_ram[0x12000], 0, 0x80);
}

void NMI_HandleArbitraryTileMap(const uint8 *src, int i, int i_end) {  // 808dae
  uint16 *r10 = &word_7F4000;
  do {
    memcpy(&g_zenv.vram[r10[i >> 1]], src, 0x80);
    src += 0x80;
  } while ((i += 2) != i_end);
  nmi_disable_core_updates = 0;
}

void NMI_UpdateBG1Wall() {  // 808e09
  // Secret Wall Right
  CopyToVramVertical(nmi_load_target_addr, &g_ram[0xc880], 0x40);
  CopyToVramVertical(nmi_load_target_addr + 0x800, &g_ram[0xc8c0], 0x40);
}

void NMI_TileMapNothing() {  // 808e4b
}

void NMI_UpdateLoadLightWorldMap() {  // 808e54
  static const uint16 kLightWorldTileMapDsts[4] = { 0, 0x20, 0x1000, 0x1020 };
  const uint8 *src = GetLightOverworldTilemap();
  for (int j = 0; j != 4; j++) {
    int t = kLightWorldTileMapDsts[j];
    for (int i = 0x20; i; i--) {
      CopyToVramLow(src, t, 0x20);
      src += 32;
      t += 0x80;
    }
  }
}

void NMI_UpdateBG2Left() {  // 808ea9
  CopyToVram(0, &g_ram[0x10000], 0x800);
  CopyToVram(0x800, &g_ram[0x10800], 0x800);
}

void NMI_UpdateBGChar3and4() {  // 808ee7
  memcpy(&g_zenv.vram[0x2c00], &g_ram[0x10000], 0x1000);
  nmi_disable_core_updates = 0;
}

void NMI_UpdateBGChar5and6() {  // 808f16
  memcpy(&g_zenv.vram[0x3400], &g_ram[0x11000], 0x1000);
  nmi_disable_core_updates = 0;
}

void NMI_UpdateBGCharHalf() {  // 808f45
  memcpy(&g_zenv.vram[BYTE(nmi_load_target_addr) * 256], &g_ram[0x11000], 0x400);
}

void NMI_UpdateBGChar0() {  // 808f72
  NMI_RunTileMapUpdateDMA(0x2000);
}

void NMI_UpdateBGChar1() {  // 808f79
  NMI_RunTileMapUpdateDMA(0x2800);
}

void NMI_UpdateBGChar2() {  // 808f80
  NMI_RunTileMapUpdateDMA(0x3000);
}

void NMI_UpdateBGChar3() {  // 808f87
  NMI_RunTileMapUpdateDMA(0x3800);
}

void NMI_UpdateObjChar0() {  // 808f8e
  CopyToVram(0x4400, &g_ram[0x10000], 0x800);
  nmi_disable_core_updates = 0;
}

void NMI_UpdateObjChar2() {  // 808fbd
  NMI_RunTileMapUpdateDMA(0x5000);
}

void NMI_UpdateObjChar3() {  // 808fc4
  NMI_RunTileMapUpdateDMA(0x5800);
}

void NMI_RunTileMapUpdateDMA(int dst) {  // 808fc9
  CopyToVram(dst, &g_ram[0x10000], 0x1000);
  nmi_disable_core_updates = 0;
}

void NMI_UploadDarkWorldMap() {  // 808ff3
  const uint8 *src = g_ram + 0x1000;
  int t = 0x810;
  for (int i = 0x20; i; i--) {
    CopyToVramLow(src, t, 0x20);
    src += 32;
    t += 0x80;
  }
}

void NMI_UploadGameOverText() {  // 809038
  CopyToVram(0x7800, &g_ram[0x2000], 0x800);
  CopyToVram(0x7d00, &g_ram[0x3400], 0x600);
}

void NMI_UpdatePegTiles() {  // 80908b
  CopyToVram(0x3d00, &g_ram[0x10000], 0x100);
}

void NMI_UpdateStarTiles() {  // 8090b7
  CopyToVram(0x3ed0, &g_ram[0x10000], 0x40);
}

void HandleStripes14(const uint8 *p) {  // 8092a1
  while (!(p[0] & 0x80)) {
    uint16 vmem_addr = swap16(WORD(p[0]));
    uint8 vram_incr_amount = (p[2] & 0x80) >> 7;
    uint8 is_memset = p[2] & 0x40;  // Cpu BUS Address Step  (0=Increment, 2=Decrement, 1/3=Fixed) (DMA only)
    int len = (swap16(WORD(p[2])) & 0x3fff) + 1;
    p += 4;

    if (vram_incr_amount == 0) {
      uint16 *dst = &g_zenv.vram[vmem_addr];
      if (is_memset) {
        uint16 v = p[0] | p[1] << 8;
        len = (len + 1) >> 1;
        for (int i = 0; i < len; i++)
          dst[i] = v;
        p += 2;
      } else {
        memcpy(dst, p, len);
        p += len;
      }
    } else {
      // increment vram by 32 instead of 1
      uint16 *dst = &g_zenv.vram[vmem_addr];
      if (is_memset) {
        uint16 v = p[0] | p[1] << 8;
        len = (len + 1) >> 1;
        for (int i = 0; i < len; i++, dst += 32)
          *dst = v;
        p += 2;
      } else {
        assert((len & 1) == 0);
        len >>= 1;
        for (int i = 0; i < len; i++, dst += 32, p += 2)
          WORD(*dst) = WORD(*p);
      }
    }
  }
}

void NMI_UpdateIRQGFX() {  // 809347
  if (nmi_flag_update_polyhedral) {
    memcpy(&g_zenv.vram[0x5800], &g_ram[0xe800], 0x800);
    nmi_flag_update_polyhedral = 0;
  }
}

