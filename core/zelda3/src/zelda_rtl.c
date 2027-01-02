#include "zelda_rtl.h"
#include "variables.h"
#include "misc.h"
#include "overworld.h"
#include "nmi.h"
#include "poly.h"
#include "attract.h"
#include "snes/ppu.h"
#include "snes/snes_regs.h"
#include "snes/dma.h"
#include "snes/dsp.h"
#include "spc_player.h"
#include "util.h"
#include "audio.h"
#include "assets.h"
#include "gba_alttp.h"
#include "game_hooks.h"
#include "handheld/pad.h"
#include "handheld/world.h"
#include "light_scene.h"
#include "hd_weather.h"
#include "dim_flashes.h"
#include "handheld/looks.h"
#include "other_players.h"
#include "handheld/handheld_view.h"
#include "handheld/drawn_picture.h"
#include "enemies/enemy_burn.h"
ZeldaEnv g_zenv;
uint8 g_ram[131072];

// One slot per WRAM gate word; features.h aliases the three legacy g_wanted_zelda_features* names onto
// slots 0-2, so this replaces those globals without touching a single caller.
uint32 g_wanted_gate_words[kGateWordCount];

static void Startup_InitializeMemory();

typedef struct SimpleHdma {
  const uint8 *table;
  const uint8 *indir_ptr;
  uint8 rep_count;
  uint8 mode;
  uint8 ppu_addr;
  uint8 indir_bank;
} SimpleHdma;
static void SimpleHdma_Init(SimpleHdma *c, DmaChannel *dc);
static void SimpleHdma_DoLine(SimpleHdma *c);

static const uint8 bAdrOffsets[8][4] = {
  {0, 0, 0, 0},
  {0, 1, 0, 1},
  {0, 0, 0, 0},
  {0, 0, 1, 1},
  {0, 1, 2, 3},
  {0, 1, 0, 1},
  {0, 0, 0, 0},
  {0, 0, 1, 1}
};
static const uint8 transferLength[8] = {
  1, 2, 2, 4, 4, 4, 2, 4
};
const uint16 kUpperBitmasks[] = { 0x8000, 0x4000, 0x2000, 0x1000, 0x800, 0x400, 0x200, 0x100, 0x80, 0x40, 0x20, 0x10, 8, 4, 2, 1 };
const uint8 kLitTorchesColorPlus[] = {31, 8, 4, 0};
const uint8 kDungeonCrystalPendantBit[15] = {0, 0, 4, 2, 0, 16, 2, 1, 64, 4, 1, 32, 8, 0, 0};
const int8 kGetBestActionToPerformOnTile_x[4] = { 7, 7, -3, 16 };
const int8 kGetBestActionToPerformOnTile_y[4] = { 6, 24, 12, 12 };
#define AT_WORD(x) (uint8)(x), (x)>>8
// direct
static const uint8 kAttractDmaTable0[13] = {0x20, AT_WORD(0x00ff), 0x50, AT_WORD(0xe018), 0x50, AT_WORD(0xe018), 1, AT_WORD(0x00ff), 0};
static const uint8 kAttractDmaTable1[10] = {0x48, AT_WORD(0x00ff), 0x30, AT_WORD(0xd830), 1, AT_WORD(0x00ff), 0};
static const uint8 kHdmaTableForEnding[19] = {
  0x52, AT_WORD(0x600), 8, AT_WORD(0xe2), 8, AT_WORD(0x602), 5, AT_WORD(0x604), 0x10, AT_WORD(0x606), 0x81, AT_WORD(0xe2), 0,
};
static const uint8 kSpotlightIndirectHdma[7] = {0xf8, AT_WORD(0x1b00), 0xf8, AT_WORD(0x1bf0), 0};
static const uint8 kMapModeHdma0[7] = {0xf0, AT_WORD(0xdd27), 0xf0, AT_WORD(0xde07), 0};
static const uint8 kMapModeHdma1[7] = {0xf0, AT_WORD(0xdee7), 0xf0, AT_WORD(0xdfc7), 0};
static const uint8 kAttractIndirectHdmaTab[7] = {0xf0, AT_WORD(0x1b00), 0xf0, AT_WORD(0x1be0), 0};
static const uint8 kHdmaTableForPrayingScene[7] = {0xf8, AT_WORD(0x1b00), 0xf8, AT_WORD(0x1bf0), 0};

void zelda_ppu_write(uint32_t adr, uint8_t val) {
  assert(adr >= INIDISP && adr <= STAT78);
  ppu_write(g_zenv.ppu, (uint8)adr, val);
}

void zelda_ppu_write_word(uint32_t adr, uint16_t val) {
  zelda_ppu_write(adr, val);
  zelda_ppu_write(adr + 1, val >> 8);
}

static const uint8 *SimpleHdma_GetPtr(uint32 p) {
  switch (p) {

  case 0xCFA87: return kAttractDmaTable0;
  case 0xCFA94: return kAttractDmaTable1;
  case 0xebd53: return kHdmaTableForEnding;
  case 0x0F2FB: return kSpotlightIndirectHdma;
  case 0xabdcf: return kMapModeHdma0;             // mode7
  case 0xabdd6: return kMapModeHdma1;             // mode7
  case 0xABDDD: return kAttractIndirectHdmaTab;   // mode7
  case 0x2c80c: return kHdmaTableForPrayingScene;

  case 0x1b00: return (uint8 *)hdma_table_dynamic;
  case 0x1be0: return (uint8 *)hdma_table_dynamic + 0xe0;
  case 0x1bf0: return (uint8 *)hdma_table_dynamic + 0xf0;
  case 0xadd27: return (uint8*)kMapMode_Zooms1;
  case 0xade07: return (uint8*)kMapMode_Zooms1 + 0xe0;
  case 0xadee7: return (uint8*)kMapMode_Zooms2;
  case 0xadfc7: return (uint8*)kMapMode_Zooms2 + 0xe0;
  case 0x600: return &g_ram[0x600];
  case 0x602: return &g_ram[0x602];
  case 0x604: return &g_ram[0x604];
  case 0x606: return &g_ram[0x606];
  case 0xe2: return &g_ram[0xe2];
  default:
    assert(0);
    return NULL;
  }
}

static void SimpleHdma_Init(SimpleHdma *c, DmaChannel *dc) {
  if (!dc->hdmaActive) {
    c->table = 0;
    return;
  }
  c->table = SimpleHdma_GetPtr(dc->aAdr | dc->aBank << 16);
  c->rep_count = 0;
  c->mode = dc->mode | dc->indirect << 6;
  c->ppu_addr = dc->bAdr;
  c->indir_bank = dc->indBank;
}

static void SimpleHdma_DoLine(SimpleHdma *c) {
  if (c->table == NULL)
    return;
  bool do_transfer = false;
  if ((c->rep_count & 0x7f) == 0) {
    c->rep_count = *c->table++;
    if (c->rep_count == 0) {
      c->table = NULL;
      return;
    }
    if(c->mode & 0x40) {
      c->indir_ptr = SimpleHdma_GetPtr(c->indir_bank << 16 | c->table[0] | c->table[1] * 256);
      c->table += 2;
    }
    do_transfer = true;
  }
  if(do_transfer || c->rep_count & 0x80) {
    for(int j = 0, j_end = transferLength[c->mode & 7]; j < j_end; j++) {
      uint8 v = c->mode & 0x40 ? *c->indir_ptr++ : *c->table++;
      zelda_ppu_write(0x2100 + c->ppu_addr + bAdrOffsets[c->mode & 7][j], v);
    }
  }
  c->rep_count--;
}

// Overworld area geometry tables (defined in overworld.c). Used to locate the destination area's content
// when building a transition tilemap that spans two areas.
extern const uint16 kOverworld_OffsetBaseX[64];
extern const uint16 kOverworld_OffsetBaseY[64];
extern const int16 kOverworld_Func6B_AreaDelta[4];
extern const uint16 kOverworld_Size1[2];  // area camera Y span (small/big); used to centre the destination
extern const uint16 kOverworld_Size2[2];  // area camera X span (small/big); used to centre the destination

// Snapshot of the source area's map16, kept while stationary so a scroll transition can build a world
// tilemap spanning BOTH areas. dung_bg2 holds only one area and is overwritten with the destination
// partway through the transition, so we must keep our own copy of the source.
static uint16 g_ow_src_map16[0x1000];  // copy of dung_bg2 (64x64 map16) for the source area
static int g_ow_src_xs, g_ow_src_xe, g_ow_src_ys, g_ow_src_ye, g_ow_src_area;
// First scroll-chain submodule a frame can report with the destination map in dung_bg2: submodule 3
// (Module09_LoadNewMapAndGFX) decompresses it and advances to 4 before the frame is drawn.
enum { kOwSubmoduleDestMapLoaded = 4 };

// Blit one overworld area's map16 (64-wide) into the linear world buffer as map8 tiles, at tile offset
// (offX, offY). The offset may be NEGATIVE (the map starts before the buffer), so the source range is
// clamped up front rather than tested per cell; tiles outside the buffer are simply never visited, and
// the caller clears the buffer first wherever gaps can remain.
static void BlitAreaMap16(uint16 *world, int worldW, int worldH, const uint16 *map16,
                          int areaWt, int areaHt, int offX, int offY, const uint16 *map8) {
  int ay0 = IntMax(0, -offY), ay1 = IntMin(areaHt, worldH - offY);
  int ax0 = IntMax(0, -offX), ax1 = IntMin(areaWt, worldW - offX);
  for (int ay = ay0; ay < ay1; ay++) {
    const uint16 *m16row = map16 + (size_t)(ay >> 1) * 64;
    uint16 *dst = world + (size_t)(offY + ay) * worldW;
    int suby = ay & 1;
    for (int ax = ax0; ax < ax1; ax++) {
      const uint16 *s = map8 + (size_t)m16row[ax >> 1] * 4;  // 2x2 sub-tiles: TL=s[0] TR=s[1] BL=s[2] BR=s[3]
      dst[offX + ax] = s[suby * 2 + (ax & 1)];
    }
  }
}

// Expand the resident overworld map16 (dung_bg2 — the full current area) into the BG2 layer's linear
// "world" tilemap so the widescreen view can extend past the 512px SNES tilemap into real map instead of
// wrapping. Out-of-area columns clamp to transparent (edge-mirror). Also snapshots the area for transitions.
static void BuildOverworldWorldTilemap(bool specialArea) {
  BgLayer *bg = &g_zenv.ppu->bgLayer[1];  // BG2 carries the overworld terrain (dung_bg2)
  if (!PpuEnsureWorldTilemap(bg)) { bg->worldW = bg->worldH = 0; bg->useWorld = false; return; }  // OOM: stock path
  int originX = ow_scroll_vars0.xstart, originY = ow_scroll_vars0.ystart;
  int w = (((int)ow_scroll_vars0.xend - originX) >> 3) + 32;  // area width in 8x8 tiles (+32 = the 256px view)
  int h = (((int)ow_scroll_vars0.yend - originY) >> 3) + 32;
  w = IntMax(0, IntMin(w, kPpuWorldTiles));
  h = IntMax(0, IntMin(h, kPpuWorldTiles));
  // Where dung_bg2's tile (0,0) actually sits in world pixels. The overworld special areas pack several
  // sub-locations into one map16 and give each its own camera bounds, so the map's origin and the scroll
  // range's origin are different values there. Blitting at (0,0) regardless made such a sub-location draw
  // the tiles of whichever one sits at the map origin, while collision and every other lookup, which all
  // go through this same origin, kept using the right ones.
  //
  // A normal area has the two equal by construction: Overworld_SetCameraBoundaries and
  // Overworld_LoadGFXAndScreenSize read the same kOverworld_OffsetBase* entry. So the offset is zero
  // there, and consulting the base can only do harm, because the two are updated at different moments.
  // A crossing repoints the base at the destination area as it starts, while the camera bounds keep
  // describing the area still on screen until the scroll lands. Between those two moments the pair names
  // two different areas, the offset comes out one whole area wide, and the blit lands outside the buffer
  // entirely, so every visible frame of the crossing draws the no-data gap instead of terrain.
  int offX = 0, offY = 0;
  if (specialArea) {
    offX = ((((int)overworld_offset_base_x) << 3) - originX) >> 3;
    offY = (((int)overworld_offset_base_y) - originY) >> 3;
  }
  // dung_bg2 is a 64x64 map16 = 128x128 map8 tiles, and that is its whole extent: blitting further would
  // read past it (the special overworld's scroll range alone reaches 132 tile rows).
  int bw = 128, bh = 128;
  if (offX > 0 || offY > 0 || offX + bw < w || offY + bh < h)
    memset(bg->world, 0, (size_t)w * h * sizeof(uint16));
  BlitAreaMap16(bg->world, w, h, dung_bg2, bw, bh, offX, offY, GetMap16toMap8Table());
  // Repeat the last real row over the vertical overshoot instead of leaving it a no-data gap. The camera
  // range genuinely allows one row more than the area owns: the bottom scanline samples vScroll + 224, so
  // at the range's lowest camera (yend) that is row 1024 of a 1024-row area. Left as a gap it rendered as
  // a hard coloured line across the foot of the screen; repeating the row above makes it continue the
  // terrain, which is what the hardware's overscan hid.
  int lastRow = offY + bh - 1;
  if (lastRow >= 0 && !Fluid_On(kFluid_Land))
    for (int ry = lastRow + 1; ry < h; ry++)
      memcpy(bg->world + (size_t)ry * w, bg->world + (size_t)lastRow * w, (size_t)w * sizeof(uint16));
  GameHook_WorldRowsPastCameraRange(bg->world, w, h);  // world_range_rows.c
  bg->worldW = w, bg->worldH = h;
  // The overworld BG scroll wraps at the 1024px tilemap, so the PPU hScroll/vScroll carry only the low 10
  // bits. worldOff re-adds the 1024-aligned high part minus the area origin, so the fetch's local (x,y)
  // maps back to an absolute area tile.
  bg->worldOffX = ((int)BG2HOFS_copy2 & ~0x3ff) - originX;
  bg->worldOffY = ((int)BG2VOFS_copy2 & ~0x3ff) - originY;
  bg->useWorld = true;
  // Snapshot the source area (map16 + bounds + index) for a possible upcoming scroll transition.
  memcpy(g_ow_src_map16, dung_bg2, sizeof(g_ow_src_map16));
  g_ow_src_xs = originX, g_ow_src_xe = ow_scroll_vars0.xend;
  g_ow_src_ys = originY, g_ow_src_ye = ow_scroll_vars0.yend;
  g_ow_src_area = (BYTE(current_area_of_player) >> 1) & 0x3f;
}


// Build a world tilemap spanning the source area (from the snapshot) AND the destination area (live
// dung_bg2, loaded partway through the transition), so the camera-locked wide/tall view pans smoothly
// across the seam with real content on both sides — no 512px wrap, no black, at any aspect ratio.
static void BuildTransitionWorldTilemap(int destArea, bool destMapLoaded) {
  BgLayer *bg = &g_zenv.ppu->bgLayer[1];
  if (!PpuEnsureWorldTilemap(bg)) { bg->worldW = bg->worldH = 0; bg->useWorld = false; return; }  // OOM: stock path
  // Blit each area's ACTUAL map16 extent (32x32 small / 64x64 large = 64/128 map8 tiles per side), NOT the
  // scroll-range + 256: the vertical scroll range (Size1) overshoots the real map16 by ~30px, and reading
  // past the map16 produces garbage. Using the true size also makes the two areas tile exactly at the seam.
  int srcTiles = kOverworldMapIsSmall[g_ow_src_area] ? 64 : 128;
  int destTiles = kOverworldMapIsSmall[destArea] ? 64 : 128;
  int destXs = kOverworld_OffsetBaseX[destArea], destYs = kOverworld_OffsetBaseY[destArea];
  int left = IntMin(g_ow_src_xs, destXs), top = IntMin(g_ow_src_ys, destYs);
  int right = IntMax(g_ow_src_xs + srcTiles * 8, destXs + destTiles * 8);
  int bottom = IntMax(g_ow_src_ys + srcTiles * 8, destYs + destTiles * 8);
  int w = IntMax(0, IntMin((right - left) >> 3, kPpuWorldTiles));
  int h = IntMax(0, IntMin((bottom - top) >> 3, kPpuWorldTiles));
  const uint16 *map8 = GetMap16toMap8Table();
  memset(bg->world, 0, (size_t)w * h * sizeof(uint16));  // gaps / out-of-area = transparent
  BlitAreaMap16(bg->world, w, h, g_ow_src_map16, srcTiles, srcTiles,
                (g_ow_src_xs - left) >> 3, (g_ow_src_ys - top) >> 3, map8);
  // Until the destination is decompressed, dung_bg2 still holds the source. Blitting it at the
  // destination origin drew the source's own terrain across the seam as if it were the next area.
  if (destMapLoaded)
    BlitAreaMap16(bg->world, w, h, dung_bg2, destTiles, destTiles,
                  (destXs - left) >> 3, (destYs - top) >> 3, map8);
  bg->worldW = w, bg->worldH = h;
  bg->worldOffX = ((int)BG2HOFS_copy2 & ~0x3ff) - left;
  bg->worldOffY = ((int)BG2VOFS_copy2 & ~0x3ff) - top;
  bg->useWorld = true;
}

// Snapshot of the room being left, taken at inter-room transition start (before the target's
// layers overwrite the live buffers), so the transition can keep the previous screen drawn.
static uint16 g_dun_src_bg2[4096], g_dun_src_bg1[4096];
static int g_dun_src_shift_x, g_dun_src_shift_y;
static bool g_dun_src_valid;
// Dissolve state: the incoming room fades in from the void at transition start, and the room
// just left fades back to the void once the transition completes.
enum { kDunFadeFrames = 24, kDunDitherFull = 17, kDunShakeMargin = 64 };
static int g_dun_fade_in, g_dun_fade_out;

void ZeldaSnapshotDungeonTransitionSource(void) {
  GbaAlttp_KeepLeftWater();
  g_dun_src_valid = false;
  if (!(enhanced_features0 & kFeatures0_SmoothTransitions) || !GbaAlttp_IsBakedRoomActive())
    return;
  memcpy(g_dun_src_bg2, dung_bg2, sizeof(g_dun_src_bg2));
  memcpy(g_dun_src_bg1, dung_bg1, sizeof(g_dun_src_bg1));
  GbaAlttp_LendLeftWaterRow(g_dun_src_bg1);
  int st = overworld_screen_transition;
  g_dun_src_shift_x = st == 2 ? -512 : st == 3 ? 512 : 0;
  g_dun_src_shift_y = st == 0 ? -512 : st == 1 ? 512 : 0;
  g_dun_src_valid = true;
  g_dun_fade_in = 0;
  g_dun_fade_out = 0;
}

// 64x64-word room layer into the world tilemap at a tile offset, through an ordered-dither
// mask: cells whose threshold is below `level` (0..17) show the room, the rest keep the void
// already in the buffer - level 17 shows everything, 0 nothing.
static void BlitRoomWords(uint16 *world, int worldW, int worldH, const uint16 *room,
                          int offX, int offY, int level) {
  static const uint8 kBayer[16] = { 0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5 };
  if (level <= 0)
    return;
  for (int ry = 0; ry < 64; ry++) {
    int by = offY + ry;
    if ((unsigned)by >= (unsigned)worldH)
      continue;
    uint16 *dst = world + (size_t)by * worldW + offX;
    const uint16 *src = room + ry * 64;
    if (level >= kDunDitherFull - 1) {
      memcpy(dst, src, 64 * sizeof(uint16));
    } else {
      const uint8 *brow = &kBayer[(ry & 3) * 4];
      for (int rx = 0; rx < 64; rx++) {
        if (brow[rx & 3] < level)
          dst[rx] = src[rx];
      }
    }
  }
}

// The margin ring around the rooms, wide enough to cover any horizontal budget the build allows.
enum { kDunWorldMarginTiles = kPpuExtraLeftRight / 8 };
// Beyond the room the lower layer continues the grey stipple void the rooms already use for
// their own margins; the upper layer continues with its transparent filler tile. The void is the
// ceiling, so it has the priority bit: a player halfway through a side door stays under it.
enum { kDunVoidWordBg2 = 0x3c15, kDunVoidWordBg1 = 0x01ec };

// World tilemap for the bank rooms: the current room (and, mid-transition, the room being
// left at its visual position) ringed by the stipple void, so the widescreen band always
// renders real content — no black bar at a room edge, no wrapped fetch leaking the wrong
// half, and the previous screen stays drawn until a transition completes.
static bool BuildDungeonWorldTilemap(bool in_transition) {
  // The room being left dissolves back to the void after the transition; the incoming room
  // dissolves in from it while the transition runs. The live buffers hold the incoming room
  // only once the transition's room load has run (subsubmodule 2+); before that the target
  // area stays void, which also covers the trigger frame that has no snapshot yet.
  if (in_transition) {
    if (!g_dun_src_valid && subsubmodule_index == 0)
      ZeldaSnapshotDungeonTransitionSource();
    // A way that fades to black shows the room being left until it is black, and the incoming one
    // alone after that.
    if (GbaAlttp_RoomChangesInBlack())
      g_dun_src_valid = false;
    else if (!GbaAlttp_WayFades() && (subsubmodule_index >= 2 || g_dun_fade_in > 0))
      g_dun_fade_in++;
    g_dun_fade_out = kDunFadeFrames;
  } else if (g_dun_fade_out > 0) {
    if (--g_dun_fade_out == 0)
      g_dun_src_valid = false;
  }
  bool with_source = g_dun_src_valid && (in_transition || g_dun_fade_out > 0);
  int src_level = in_transition ? kDunDitherFull : kDunDitherFull * g_dun_fade_out / kDunFadeFrames;
  int target_level = in_transition ? kDunDitherFull * g_dun_fade_in / kDunFadeFrames : kDunDitherFull;
  int targetX = (dungeon_room_index & 0xf) << 9;
  int targetY = (dungeon_room_index & 0xff0) << 5;
  // A warp names the next room while the camera still stands in the old one, so outside a scroll the
  // room is where the camera is. The margin keeps a shaken camera in its own room.
  if (!in_transition) {
    targetX = (BG2HOFS_copy2 + kDunShakeMargin) & ~0x1ff;
    targetY = (BG2VOFS_copy2 + kDunShakeMargin) & ~0x1ff;
  }
  int srcX = targetX, srcY = targetY;
  if (with_source)
    srcX += g_dun_src_shift_x, srcY += g_dun_src_shift_y;
  int m = kDunWorldMarginTiles * 8;
  int left = IntMin(targetX, srcX) - m, top = IntMin(targetY, srcY) - m;
  int w = (IntMax(targetX, srcX) + 512 + m - left) >> 3;
  int h = (IntMax(targetY, srcY) + 512 + m - top) >> 3;
  if (w > kPpuWorldTiles || h > kPpuWorldTiles)
    return false;
  const uint16 *live[2] = { dung_bg2, dung_bg1 };
  const uint16 *snap[2] = { g_dun_src_bg2, g_dun_src_bg1 };
  const uint16 fill[2] = { kDunVoidWordBg2, kDunVoidWordBg1 };
  bool ok = false;
  for (int li = 0; li < 2; li++) {
    BgLayer *bg = &g_zenv.ppu->bgLayer[li == 0 ? 1 : 0];
    if (!PpuEnsureWorldTilemap(bg)) {
      bg->worldW = bg->worldH = 0;
      bg->useWorld = false;
      continue;
    }
    for (int i = 0, n = w * h; i < n; i++)
      bg->world[i] = fill[li];
    if (with_source)
      BlitRoomWords(bg->world, w, h, snap[li], (srcX - left) >> 3, (srcY - top) >> 3, src_level);
    if (li == 0 && with_source && src_level == kDunDitherFull)
      GbaAlttp_ContinueOpenSides(bg->world, w, (srcX - left) >> 3, (srcY - top) >> 3, snap[li]);
    BlitRoomWords(bg->world, w, h, live[li], (targetX - left) >> 3, (targetY - top) >> 3,
                  with_source ? target_level : kDunDitherFull);
    if (li == 0 && (!with_source || target_level >= kDunDitherFull))
      GbaAlttp_ContinueOpenSides(bg->world, w, (targetX - left) >> 3, (targetY - top) >> 3, live[li]);
    bg->worldW = w, bg->worldH = h;
    bg->worldOffX = ((int)BG2HOFS_copy2 & ~0x3ff) - left;
    bg->worldOffY = ((int)BG2VOFS_copy2 & ~0x3ff) - top;
    bg->useWorld = true;
    ok = true;
  }
  return ok;
}

// Last stationary (submodule 0) camera-lock state. A scroll transition always moves the camera exactly one
// 256px screen to the adjacent area, so we interpolate the lock shift from this saved value to its negation
// as the camera crosses — the view pans smoothly across the seam instead of jumping when the lock hands off.
static int g_lock_last_shift_x, g_lock_last_shift_y;
static int g_lock_last_cam_x, g_lock_last_cam_y;

// Set each frame to the camera-lock shift on each axis: non-zero while the lock holds the rendered view at a
// boundary (the game camera is pinned but the view is shifted to the area edge). Consumers: the overworld
// parallax (BG1) holds when non-zero so it doesn't drift against the static scene; the sprite proximity
// loader scans the lock band (the shifted side) so sprites in the extended view spawn even while pinned.
int g_camera_lock_shift_x, g_camera_lock_shift_y;
int g_render_extra_left, g_render_extra_right;
int g_render_extra_top, g_render_extra_bottom;
int g_band_lo_x, g_band_hi_x;  // window the sprite band classifier last used, for the diagnostic dump

// Camera-lock clamp for one axis: the rendered-view camera position the lock pins to, given the real game
// camera, the area's scroll bounds [start,end], and that side's budget. The inset is half the area span at
// most, so an area narrower/shorter than the view simply centers (the clamp collapses to the midpoint). The
// lock shift is then (cam - clamp) and the low-side content extent is (clamp - start). A non-positive budget
// (e.g. no vertical space in the pure-wide config) yields clamp == cam, i.e. no lock / no shift on that axis.
static int CameraLockClamp(int cam, int start, int end, int budget) {
  int inset = IntMin(budget, (end - start) / 2);
  if (inset <= 0)
    return cam;
  int clamped = IntMax(cam, start + inset);
  return IntMin(clamped, end - inset);
}

static void ConfigurePpuSideSpace() {
  // Let PPU impl know about the maximum allowed extra space on the sides and bottom
  int extra_right = 0, extra_left = 0, extra_bottom = 0, extra_top = 0;
  g_zenv.ppu->bgLayer[1].useWorld = false;  // re-enabled per-frame only for outdoor areas (below)
  g_zenv.ppu->bgLayer[0].useWorld = false;  // re-enabled per-frame only by the dungeon transition build
  g_zenv.ppu->cameraLockShiftX = g_zenv.ppu->cameraLockShiftY = 0;  // set only by the stationary overworld lock branch
//  printf("main %d, sub %d  (%d, %d, %d)\n", main_module_index, submodule_index, BG2HOFS_copy2, room_bounds_x.v[2 | (quadrant_fullsize_x >> 1)], quadrant_fullsize_x >> 1);
  int mod = main_module_index;
  if (mod == 14)
    mod = saved_module_for_menu;
  // The game-over module is drawn over the play it interrupted, which it leaves standing. Reading it as
  // the module the player died in keeps the wide/tall view through the red fill and the menu. Resolved
  // before the special-area test so a death in one of those areas still reads as that area.
  mod = GameHook_GameOverViewModule(mod);
  // A spotlight transition draws the scene it is crossing between, so it is read as that scene's module.
  mod = GameHook_SpotlightViewModule(mod);
  // MODULE_OVERWORLD_SPECIAL_AREA is normal interactive outdoor gameplay even though the
  // module never returns to 9. Checked against `mod`
  // (already menu-remapped above) via the *For() form, not GameHook_IsOverworldSpecialArea()
  // — that reads the raw module and would miss this case the instant the pause menu opens
  // over it (main_module_index is 14 then, not 11, even though the location hasn't
  // changed), collapsing the view back to the base 256x224 frame on every pause.
  // A victory, a save and quit, a mirror warp, the pyramid scene and the triforce room all draw over the
  // scene the player is standing in. Resolved before the special-area test, since the triforce room is one.
  mod = GameHook_InterruptedSceneModule(mod);
  bool isSpecialArea = GameHook_IsOverworldSpecialAreaFor(mod);
  // The pit-fall crossing is its own module and shows no scene of its own: it renders the departure
  // area, then the room below. Reading it as whichever of those two it is currently showing carries
  // the wide/tall view through the crossing instead of collapsing to the base frame for its duration.
  mod = GameHook_PitFallViewModule(mod);
  if (mod == 9 || isSpecialArea) {
    if (GameHook_WorldMapPictureIsUp()) {
      // World map
      extra_left = kPpuExtraLeftRight, extra_right = kPpuExtraLeftRight;
      extra_bottom = 16;
    } else {
      // outdoors
      extra_left = BG2HOFS_copy2 - ow_scroll_vars0.xstart;
      extra_right = ow_scroll_vars0.xend - BG2HOFS_copy2;
      extra_bottom = ow_scroll_vars0.yend - BG2VOFS_copy2;
      extra_top = IntMax(0, BG2VOFS_copy2 - ow_scroll_vars0.ystart);  // tall: rows above the camera (mirror of extra_bottom)
      // Apply the lock + linear world tilemap whenever the overworld view is stationary in a fully-loaded
      // area: submodule 0 (normal play) OR the inventory menu overlay (main_module 14), which can only be
      // opened from submodule 0 and freezes the camera/area at that state — so the same lock keeps the
      // overworld behind the menu aligned instead of snapping back to an unshifted view. The special-area
      // flavor also always takes this branch, never the destArea-based transition interpolation below:
      // that path assumes a normal area index (0-63) on both ends of the scroll, and the special area's own
      // overworld_area_index (>=128) would index kOverworldMapIsSmall/kOverworld_OffsetBaseX/etc out of
      // bounds. Its own scroll bounds (ow_scroll_vars0, set by Overworld_EnterSpecialArea) are already
      // correct here regardless of submodule_index.
      // The game-over module never scrolls, whatever its submodule reads, so it holds this lock too. It
      // only reaches this branch through GameHook_GameOverViewModule, which leaves it out with the gate off.
      if (submodule_index == 0 || main_module_index == 14 || isSpecialArea || main_module_index == 18
          || GameHook_SpotlightCoversScreen() || GameHook_InterruptedSceneCoversScreen() || GameHook_StepStaysOnMap()) {
        if (enhanced_features0 & kFeatures0_CameraLockToViewport) {
          // Render-level camera lock: clamp the RENDERED view to the area so its edges rest on the
          // boundary (no out-of-area black), then shift the world fetch (below) + sprites (ppu eval) by
          // the same delta. The game camera (BG2VOFS) and the overworld scroll/transition logic are
          // untouched — this is purely visual. CameraLockClamp halves the inset so a small area centers.
          int clampedH = CameraLockClamp((int)BG2HOFS_copy2, (int)ow_scroll_vars0.xstart, (int)ow_scroll_vars0.xend, (int)g_oam_wide_budget);
          int clampedV = CameraLockClamp((int)BG2VOFS_copy2, (int)ow_scroll_vars0.ystart, (int)ow_scroll_vars0.yend, (int)g_oam_tall_budget);
          g_zenv.ppu->cameraLockShiftX = (int)BG2HOFS_copy2 - clampedH;
          g_zenv.ppu->cameraLockShiftY = (int)BG2VOFS_copy2 - clampedV;
          extra_left = clampedH - (int)ow_scroll_vars0.xstart;
          extra_right = (int)ow_scroll_vars0.xend - clampedH;
          extra_top = IntMax(0, clampedV - (int)ow_scroll_vars0.ystart);
          extra_bottom = (int)ow_scroll_vars0.yend - clampedV;
        }
        // Snapshot the lock + build the linear world tilemap ONLY when the wide/tall/lock view is active.
        // At all-off this must NOT run: BuildOverworldWorldTilemap() sets bgLayer[1].useWorld=true, which
        // would switch BG2 off the stock wrapping fetch even with no widescreen and no lock.
        if (g_oam_wide_budget || g_oam_tall_budget || (enhanced_features0 & kFeatures0_CameraLockToViewport)) {
          // Remember this stationary frame's lock so a following scroll transition can interpolate from it.
          g_lock_last_shift_x = g_zenv.ppu->cameraLockShiftX;
          g_lock_last_shift_y = g_zenv.ppu->cameraLockShiftY;
          g_lock_last_cam_x = BG2HOFS_copy2;
          g_lock_last_cam_y = BG2VOFS_copy2;
          BuildOverworldWorldTilemap(isSpecialArea);
        }
      } else {
        // Non-stationary outdoor sub-states. A screen-to-screen scroll transition (the submodule 1-8 chain)
        // smoothly interpolates the lock shift on BOTH axes from the source area's stationary lock (saved on
        // the last stationary frame) to the DESTINATION area's stationary lock, so the view arrives already
        // centered on the destination — no jump when the stationary lock takes over at submodule 0 — for any
        // source/dest size combination. Any other sub-state (dungeon-exit walk, mosaic) holds the current-area
        // lock, exactly like the stationary branch.
        if ((enhanced_features0 & kFeatures0_CameraLockToViewport) || GameHook_ScrollShowsBothAreas()) {
          int dir = overworld_screen_transition & 3;  // 0 up, 1 down, 2 left, 3 right
          int destArea = g_ow_src_area + kOverworld_Func6B_AreaDelta[dir];
          // The pan of the lock is its own opt-in (GameHook_ScrollPanSteps). The map of both areas is not:
          // every scroll in a wide or tall view draws from it (scroll_both_areas.c).
          if (submodule_index <= 8 && (unsigned)destArea < 64
              && ((enhanced_features0 & kFeatures0_SmoothTransitions) || GameHook_ScrollShowsBothAreas())) {
            int big = !kOverworldMapIsSmall[destArea];
            int destXs = kOverworld_OffsetBaseX[destArea], destYs = kOverworld_OffsetBaseY[destArea];
            int destXe = destXs + kOverworld_Size2[big], destYe = destYs + kOverworld_Size1[big];
            bool xMoving = dir >= 2;  // left/right scroll the X axis, up/down the Y axis
            // Progress 0..1 from the source lock to the destination lock: hold the source before the scroll,
            // ramp with the scrolling axis's advance DURING the scroll (submodule 6), then hold the dest after
            // (submodules 7-8, the ease-off + walk-in). The scroll-target word is only the landing target
            // during submodule 6 — Overworld_SetCameraBoundaries resets it to the destination area's own
            // target the instant the scroll completes — so progress must key off the SUBMODULE, not the live
            // target, or the post-scroll frames recompute a bogus ratio and the view jitters before settling.
            int num = 0, den = 1;
            if (submodule_index >= 7) {
              num = 1, den = 1;
            } else if (submodule_index == 6) {
              int movTarget = (&up_down_scroll_target)[dir];
              int movCam = xMoving ? (int)BG2HOFS_copy2 : (int)BG2VOFS_copy2;
              int movLast = xMoving ? g_lock_last_cam_x : g_lock_last_cam_y;
              den = movTarget - movLast; if (den < 0) den = -den;
              num = movCam - movLast; if (num < 0) num = -num; if (num > den) num = den;
              if (den <= 0) num = den = 1;
            }
            num = GameHook_ScrollPanSteps(num);
            // Destination camera per axis: the perpendicular axis never moves (use the live camera); the
            // moving axis targets its landing while scrolling (submodule 6), then the live camera once landed,
            // so the shift lands exactly on the stationary clamp (the walk-in nudges the camera a few px).
            int destCamX = (xMoving && submodule_index == 6) ? (int)(&up_down_scroll_target)[dir] : (int)BG2HOFS_copy2;
            int destCamY = (!xMoving && submodule_index == 6) ? (int)(&up_down_scroll_target)[dir] : (int)BG2VOFS_copy2;
            int destShiftX = destCamX - CameraLockClamp(destCamX, destXs, destXe, (int)g_oam_wide_budget);
            int destShiftY = destCamY - CameraLockClamp(destCamY, destYs, destYe, (int)g_oam_tall_budget);
            g_zenv.ppu->cameraLockShiftX = g_lock_last_shift_x + (destShiftX - g_lock_last_shift_x) * num / den;
            g_zenv.ppu->cameraLockShiftY = g_lock_last_shift_y + (destShiftY - g_lock_last_shift_y) * num / den;
            // The margins come from the map bounds this frame's view shows, measured from the rendered
            // camera exactly as the stationary branch does, so a margin exists only past the map and
            // carries straight across the crossing. A frame can only show an area whose map is loaded.
            // Submodule 3 decompresses the destination into dung_bg2 and advances to 4 within the same
            // frame, so a frame that reports 1-3 still holds the source there: the view shows the source
            // alone, exactly like the stationary frame before it, and the destination is not blitted.
            // From 4 to 6 both maps are real, so the bounds are their union. Once the scroll has landed
            // (7-8) the live scroll bounds already name the arrival area, and the frames match the
            // stationary one that follows. PpuSetExtraSideSpace caps each side to its budget, so a side
            // deep inside the map renders its full budget. No-data gaps inside the union still fall
            // through to the black backdrop.
            bool destMapLoaded = submodule_index >= kOwSubmoduleDestMapLoaded;
            int viewH = (int)BG2HOFS_copy2 - g_zenv.ppu->cameraLockShiftX;
            int viewV = (int)BG2VOFS_copy2 - g_zenv.ppu->cameraLockShiftY;
            int shownXs = (int)ow_scroll_vars0.xstart, shownXe = (int)ow_scroll_vars0.xend;
            int shownYs = (int)ow_scroll_vars0.ystart, shownYe = (int)ow_scroll_vars0.yend;
            if (!destMapLoaded) {
              shownXs = g_ow_src_xs, shownXe = g_ow_src_xe;
              shownYs = g_ow_src_ys, shownYe = g_ow_src_ye;
            } else if (submodule_index <= 6) {
              shownXs = IntMin(g_ow_src_xs, destXs), shownXe = IntMax(g_ow_src_xe, destXe);
              shownYs = IntMin(g_ow_src_ys, destYs), shownYe = IntMax(g_ow_src_ye, destYe);
            }
            extra_left = IntMax(0, viewH - shownXs);
            extra_right = IntMax(0, shownXe - viewH);
            extra_top = IntMax(0, viewV - shownYs);
            extra_bottom = IntMax(0, shownYe - viewV);
            BuildTransitionWorldTilemap(destArea, destMapLoaded);
            // The full-width pan exposes the no-data gaps; PpuDrawBackground paints them with a sentinel that
            // BlackBackdrop renders black, matching the letterboxed margins — while the real green backdrop that
            // shows through transparent terrain (tree bases, doorways) is left untouched. (PpuBeginDrawing
            // resets renderFlags every frame, so this only affects the transition.)
            g_zenv.ppu->renderFlags |= kPpuRenderFlags_BlackBackdrop;
          } else if (enhanced_features0 & kFeatures0_CameraLockToViewport) {
            // Non-scroll sub-state (dungeon-exit walk, mosaic, ...): hold the current-area stationary lock.
            int clampedH = CameraLockClamp((int)BG2HOFS_copy2, (int)ow_scroll_vars0.xstart, (int)ow_scroll_vars0.xend, (int)g_oam_wide_budget);
            int clampedV = CameraLockClamp((int)BG2VOFS_copy2, (int)ow_scroll_vars0.ystart, (int)ow_scroll_vars0.yend, (int)g_oam_tall_budget);
            g_zenv.ppu->cameraLockShiftX = (int)BG2HOFS_copy2 - clampedH;
            g_zenv.ppu->cameraLockShiftY = (int)BG2VOFS_copy2 - clampedV;
            extra_left = clampedH - (int)ow_scroll_vars0.xstart;
            extra_right = (int)ow_scroll_vars0.xend - clampedH;
            extra_top = IntMax(0, clampedV - (int)ow_scroll_vars0.ystart);
            extra_bottom = (int)ow_scroll_vars0.yend - clampedV;
            BuildOverworldWorldTilemap(isSpecialArea);
          }
        }
        if (!g_zenv.ppu->bgLayer[1].useWorld) {
          // Stock 2-screen path (lock off, or no valid neighbour area): clamp to the 512px tilemap.
          extra_left = IntMax(0, IntMin(extra_left, 128));
          extra_right = IntMax(0, IntMin(extra_right, 128));
          extra_top = IntMax(0, IntMin(extra_top, 128));
          extra_bottom = IntMax(0, IntMin(extra_bottom, 128));
        }
      }
    }
  } else if (mod == 7) {
    // indoors, except when the light cone is in use, including the room-transition frames where the
    // game has cleared hdr_dungeon_dark_with_lantern but the cone mask is still on the subscreen.
    // Leaving a room, the bounds already hold the destination area's scroll bounds (the same bytes), so
    // the closing circle keeps the measure of the room it is still drawing.
    if (GameHook_HeldRoomView(&extra_left, &extra_right, &extra_top, &extra_bottom)) {
    } else if (!GameHook_LightConeSuppressesExtraWidth()) {
      int qm = quadrant_fullsize_x >> 1;
      extra_left = IntMax(BG2HOFS_copy2 - room_bounds_x.v[qm], 0);
      extra_right = IntMax(room_bounds_x.v[qm + 2] - BG2HOFS_copy2, 0);

      int qy = quadrant_fullsize_y >> 1;
      extra_bottom = IntMax(room_bounds_y.v[qy + 2] - BG2VOFS_copy2, 0);
      // tall: rows above the camera, bounded by the room's top edge (mirror of extra_bottom). The room's
      // tilemap is fully resident, so the stock vertical fetch represents it without wrap.
      extra_top = IntMax(BG2VOFS_copy2 - room_bounds_y.v[qy], 0);
      // Bank rooms render over the world tilemap whenever the wide view is on: stationary frames
      // get the room ringed by its stipple void (no black bar at a room edge), and an inter-room
      // scroll adds the room being left at its visual position so the previous screen stays drawn
      // until the transition completes, the same opt-in as the overworld's smooth transitions.
      // Before the view is noted, so a held view keeps the ring it was drawn with.
      if (GbaAlttp_IsBakedRoomActive() && g_oam_wide_budget != 0
          && !(hdr_dungeon_dark_with_lantern && TS_copy != 0)) {
        bool inTrans = main_module_index == 7 && submodule_index == 2;
        bool smooth = (enhanced_features0 & kFeatures0_SmoothTransitions) != 0;
        if ((!inTrans || smooth) && BuildDungeonWorldTilemap(inTrans && smooth)) {
          extra_left = extra_right = (int)g_oam_wide_budget;
          // The vertical bands fetch from the same ring: the tall budget when configured, and
          // the legacy 16-row extend-y band at the bottom otherwise (harmless at 224 lines).
          extra_top = (int)g_oam_tall_budget;
          extra_bottom = g_oam_tall_budget != 0 ? (int)g_oam_tall_budget : 16;
        }
      }
      if (main_module_index == 7)
        GameHook_NoteRoomView(extra_left, extra_right, extra_top, extra_bottom);
    }
  } else if (mod == 20 || mod == 0 || mod == 1 || GameHook_FileScreenIsWide(mod)) {
    // The opening story is five scenes of three different constructions, each with its own real extent
    // on every side, so it measures its own frame (attract_view.c). Every other module here, and the
    // story itself with the gate off, keeps the fixed frame below.
    if (!GameHook_AttractViewBudget(&extra_left, &extra_right, &extra_top, &extra_bottom)) {
      extra_left = kPpuExtraLeftRight, extra_right = kPpuExtraLeftRight;
      extra_bottom = 16;
      // A still picture stops at the original frame, so rows above and below it could only ever have shown
      // the tilemap wrapping back onto the picture. They open once the space around the picture draws that
      // screen's own background instead (fixed_picture_edges.c). PpuSetExtraSideSpace caps each side to the
      // configured budget, so a view with no extra rows still gets the same 16 the line above asks for.
      if (GameHook_FixedPictureEdgeLayers() != 0)
        extra_top = extra_bottom = kPpuExtraTopBottom;
    }
  }
  // The game-over frames that draw over the whole screen fill every side, so the iris, the colour fill and
  // the fade reach the edges. Past the loaded map the fetch finds no data, which would show the fixed colour
  // where the game shows black, so those gaps render black as they do during an area transition.
  if (GameHook_GameOverCoversScreen()) {
    extra_left = extra_right = extra_top = extra_bottom = kPpuExtraLeftRight;
    g_zenv.ppu->renderFlags |= kPpuRenderFlags_BlackBackdrop;
  }
  GameHook_FluidView(mod, &extra_left, &extra_right, &extra_top, &extra_bottom);
  PpuSetExtraSideSpace(g_zenv.ppu, extra_left, extra_right, extra_top, extra_bottom);
  // The shift is by definition how far the rendered view is inset from the game camera, so it cannot
  // exceed the budget: |shift| <= budget holds by construction. A larger value means the inputs the lock
  // was derived from did not describe this screen - a mode-7 map, for instance, whose BG2HOFS bears no
  // relation to ow_scroll_vars0. Clamping keeps a bad derivation from reaching ppu_evaluateSprites, which
  // adds the shift to every sprite and would otherwise throw whole sprite sets off the screen.
  int budget_x = GameHook_FluidMostShift(g_zenv.ppu->extraLeftRight), budget_y = GameHook_FluidMostShift(g_zenv.ppu->extraTopBottom);
  g_zenv.ppu->cameraLockShiftX = IntMax(-budget_x, IntMin(budget_x, g_zenv.ppu->cameraLockShiftX));
  g_zenv.ppu->cameraLockShiftY = IntMax(-budget_y, IntMin(budget_y, g_zenv.ppu->cameraLockShiftY));
  g_camera_lock_shift_x = g_zenv.ppu->cameraLockShiftX;
  g_camera_lock_shift_y = g_zenv.ppu->cameraLockShiftY;
  // Per-frame visible band widths, for the sprite band classifier: the rendered view spans
  // [-g_render_extra_left, 256 + g_render_extra_right] in stock-screen coordinates.
  g_render_extra_left = (int)g_zenv.ppu->extraLeftCur;
  g_render_extra_right = (int)g_zenv.ppu->extraRightCur;
  g_render_extra_top = (int)g_zenv.ppu->extraTopCur;
  g_render_extra_bottom = (int)g_zenv.ppu->extraBottomCur;
  GameHook_SouthRowsView(mod == 9 || isSpecialArea, mod == 7);
  GameHook_EntranceFadeView();
}

// Hands the renderer the iris edges for the next content row, moved with the camera lock so the circle
// stays on the player the scene shows, or leaves the 8-bit register values when it is not a wide iris
// frame. |line| is the draw loop's index: the row drawn next is that line less the top budget. Counting
// from the loop keeps the extra rows past the table's end outside the circle, where HDMA has stopped
// and would otherwise leave its last pair standing.
static void SetIrisWideWindow(int line) {
  int row = line - (int)g_zenv.ppu->extraTopBottom;  // the content row the next transfer draws
  int left, right;
  g_zenv.ppu->window1Wide = GameHook_IrisWideWindow(row, g_zenv.ppu->cameraLockShiftX, g_zenv.ppu->cameraLockShiftY, &left, &right);
  if (g_zenv.ppu->window1Wide) {
    g_zenv.ppu->window1leftWide = (int16)left;
    g_zenv.ppu->window1rightWide = (int16)right;
  }
}

// The part of a draw the game reads back (the view's bounds and the camera lock), without the picture.
// Only a race runs it, for the frames it does not draw (core/wasm-build/emscripten_replay.c).
void ZeldaViewStep(uint32 render_flags) {
  static uint8 unseen[4 * 4096];
  PpuBeginDrawing(g_zenv.ppu, unseen, 0, render_flags);
  if (g_zenv.ppu->extraLeftRight != 0 || g_zenv.ppu->extraTopBottom != 0 || render_flags & kPpuRenderFlags_Height240)
    ConfigurePpuSideSpace();
  else
    GameHook_OriginalView(g_zenv.ppu);
  if (irq_flag & 0x80) irq_flag = 0;
}

void ZeldaDrawPpuFrame(uint8 *pixel_buffer, size_t pitch, uint32 render_flags) {
  SimpleHdma hdma_chans[2];

  // The rasteriser's own diagnostics cost a branch per sprite tile, so they only accumulate when the
  // developer tools that read them are on.
  g_ppu_diag = (enhanced_features0 & kFeatures0_DeveloperTools) ? 1 : 0;

  GameHook_MedallionSigns(g_zenv.ppu->vram);  // the seed's medallion on the ground (medallion_signs.c)
  GameHook_DialogHighlightDrawBegin();  // undone by the End call after the draw (dialog_highlight_draw.c)
  GameHook_DrawnPictureBegin(g_zenv.ppu);  // undone by GameHook_DrawnPictureEnd after the draw
  GameHook_ReplaceHandOver(g_zenv.ppu, render_flags);  // undone by GameHook_ReplaceDrawEnd after the draw
  GameHook_LooksBegin(g_zenv.ppu);  // undone by GameHook_LooksEnd after the draw (handheld/looks.c)
  PpuBeginDrawing(g_zenv.ppu, pixel_buffer, pitch, render_flags);

  dma_startDma(g_zenv.dma, HDMAEN_copy, true);

  SimpleHdma_Init(&hdma_chans[0], &g_zenv.dma->channel[6]);
  SimpleHdma_Init(&hdma_chans[1], &g_zenv.dma->channel[7]);

  // Cheat: Let the PPU impl know about the hdma perspective correction so it can avoid guessing.
  if ((render_flags & kPpuRenderFlags_4x4Mode7) && g_zenv.ppu->mode == 7) {
    if (hdma_chans[0].table == kMapModeHdma0)
      PpuSetMode7PerspectiveCorrection(g_zenv.ppu, kMapMode_Zooms1[0], kMapMode_Zooms1[223]);
    else if (hdma_chans[0].table == kMapModeHdma1)
      PpuSetMode7PerspectiveCorrection(g_zenv.ppu, kMapMode_Zooms2[0], kMapMode_Zooms2[223]);
    else if (hdma_chans[0].table == kAttractIndirectHdmaTab)
      PpuSetMode7PerspectiveCorrection(g_zenv.ppu, hdma_table_dynamic[0], hdma_table_dynamic[223]);
    else
      PpuSetMode7PerspectiveCorrection(g_zenv.ppu, 0, 0);
  }

  GameHook_FluidUnder();
  if (g_zenv.ppu->extraLeftRight != 0 || g_zenv.ppu->extraTopBottom != 0 || g_zenv.ppu->farView || render_flags & kPpuRenderFlags_Height240)
    ConfigurePpuSideSpace();
  else
    GameHook_OriginalView(g_zenv.ppu);

  // Indoors: black out the ceiling past a room's walls (hide_space_beyond_walls.c). Asked per frame
  // because PpuBeginDrawing just reset the flags, so the overworld never carries it. The ceiling words
  // make the PPU draw those tiles as the gap sentinel, and BlackBackdrop renders the sentinel black.
  {
    const uint16 *fill = NULL;
    int fillWords = GameHook_HideSpaceBeyondWallsFill(&fill);
    PpuSetHiddenTiles(g_zenv.ppu, fill, fillWords);
    if (fillWords) g_zenv.ppu->renderFlags |= kPpuRenderFlags_BlackBackdrop;
  }

  // A still picture that fills the original frame (the title, the file screen) has one tilemap screen
  // and nothing past it, so the space around it sampled the picture again. Hand the PPU the layers that
  // should carry the screen's own background block out there instead (fixed_picture_edges.c). Asked per
  // frame, like the hide above, because PpuBeginDrawing just cleared the request.
  PpuSetEdgeTiles(g_zenv.ppu, GameHook_FixedPictureEdgeLayers());
  GameHook_TitleMaskLayers(g_zenv.ppu);
  GameHook_WorldMapSidePlane(g_zenv.ppu);  // the overworld map's sides in a wide view (world_map_view.c)

  // Total physical buffer rows = base 224 + top budget + bottom budget. The top budget is the tall extra
  // per side (extraTopBottom); the bottom budget matches it for tall, else the legacy +16 (extend_y). This
  // MUST equal g_snes_height (emscripten_main.c) or ppu_runLine overruns the texture. V == 0 ⇒ 224 or 240.
  int topBudget = g_zenv.ppu->extraTopBottom;
  int botBudget = topBudget > 0 ? topBudget : (render_flags & kPpuRenderFlags_Height240 ? 16 : 0);
  int height = 224 + topBudget + botBudget;

  // Tall: hand this frame's per-sprite high Y bit to the PPU so ppu_evaluateSprites can place sprites
  // across the whole pan (OAM Y is only 8-bit). g_oam_y_high was filled by the OAM helpers this frame.
  if (topBudget || g_zenv.ppu->farView) {
    for (int s = 0; s < 128; s++)
      g_zenv.ppu->oamHighY[s] = g_oam_y_high[s];
  }
  // Wide: hand this frame's per-sprite high X (bits above the stock 9) to the PPU so ppu_evaluateSprites
  // can place sprites at their true X across a >512px view (OAM X is only 9-bit). Filled by the OAM helpers.
  if (g_oam_wide_budget) {
    for (int s = 0; s < 128; s++)
      g_zenv.ppu->oamHighX[s] = g_oam_x_high[s];
  }
  // Custom sheet: hand over this frame's player slots so the PPU resolves them against the private palette
  // bank rather than the sprite palette the gear shares with villagers and followers.
  if (g_zenv.ppu->playerPalActive) {
    for (int s = 0; s < 128; s++)
      g_zenv.ppu->oamIsPlayer[s] = g_oam_player[s];
  }
  // Sprites placed for the base frame on a frame whose scene the camera lock shifts: they keep their place.
  g_zenv.ppu->lockShiftSomeFixed = GameHook_LockFixedSlots(g_zenv.ppu->oamLockFixed);
  GbaAlttp_BlendSpritesUnderWater(g_zenv.ppu);
  GameHook_OtherPlayersHandOver(g_zenv.ppu);  // the players of other games in this picture (other_players.c)

  // The iris writes its circle to the window through this indirect table. On the frames that widen it,
  // each transferred line also hands the renderer the circle's unclamped edges (iris_wide.c).
  // A tall view draws rows before the picture; the tables HDMA feeds describe the picture's own lines, so
  // the transfers wait for it. Those rows belong to no line of the table, so window 1 is opened across
  // them first: left at 0 and right at the last column is the same as no window at all, where the stale
  // pair the channel happened to hold could be a one column slit, which is what leaked down the screen.
  const int hdma_first_line = GameHook_HdmaWaitsForPicture() ? topBudget : 0;
  if (hdma_first_line) {
    // Where the window carries the scene's own effect, opening it leaves those rows undarkened. Push
    // the table's first line into the registers and put the channels back, so the band holds the
    // picture's first line and the picture still starts from it.
    bool held = false;
    if (GameHook_HdmaBandHoldsFirstLine() && (hdma_chans[0].table || hdma_chans[1].table)) {
      SimpleHdma save0 = hdma_chans[0], save1 = hdma_chans[1];
      SimpleHdma_DoLine(&hdma_chans[0]);
      SimpleHdma_DoLine(&hdma_chans[1]);
      hdma_chans[0] = save0, hdma_chans[1] = save1;
      held = true;
    }
    if (!held) {
      zelda_ppu_write(WH0, 0);
      zelda_ppu_write(WH1, 0xff);
    }
  }

  bool iris_wide = false;
  if (g_zenv.ppu->extraLeftCur | g_zenv.ppu->extraRightCur | g_zenv.ppu->extraTopCur | g_zenv.ppu->extraBottomCur) {
    for (int c = 0; c < 2; c++)
      if ((hdma_chans[c].table == kSpotlightIndirectHdma || hdma_chans[c].table == kHdmaTableForPrayingScene)
          && hdma_chans[c].ppu_addr == (uint8)WH0)
        iris_wide = true;
  }

  GameHook_DimFlashesBegin(g_zenv.ppu);  // undone by the End call after the lines (dim_flashes.h)
  GameHook_HdWeatherBegin(g_zenv.ppu);  // undone by the End call after the lines (hd_weather.h)
  GameHook_LightSceneBegin(g_zenv.ppu, height);  // undone by the End call after the lines (light_scene.h)
  GameHook_FluidCoverBegin();  // undone by the End call after the lines (fluid/fluid_cover.c)
  GameHook_CorrectedTilesBegin(g_zenv.ppu);  // undone by the End call after the lines (corrected_tiles.h)
  GameHook_GroundTilesBegin(g_zenv.ppu);  // undone by the End call after the lines (handheld/ground_tiles.c)
  EnemyBurn_Begin(g_zenv.ppu);
  for (int i = 0; i <= height; i++) {
    if (irq_flag && i == GameHook_FileSelectSplitLine() + topBudget) {  // file-select BG3 split, content line shifted down by the top budget
      zelda_ppu_write(BG3HOFS, selectfile_var8);
      zelda_ppu_write(BG3HOFS, selectfile_var8 >> 8);
      zelda_ppu_write(BG3VOFS, 0);
      zelda_ppu_write(BG3VOFS, 0);
      if (irq_flag & 0x80) {
        irq_flag = 0;
        zelda_snes_dummy_write(NMITIMEN, 0x81);
      }
    }
    ppu_runLine(g_zenv.ppu, i);
    if (i >= hdma_first_line) {
      SimpleHdma_DoLine(&hdma_chans[0]);
      SimpleHdma_DoLine(&hdma_chans[1]);
    }
    if (iris_wide)
      SetIrisWideWindow(i);
    GameHook_MirrorWaveRow(i);  // the mirror warp's wave in a tall view (mirror_wave_view.c)
    // The world fetch follows a scroll the transfers just moved across a 1024 px block (world_scroll_carry.c).
    GameHook_WorldFetchFollowsScroll(i == height);
  }
  EnemyBurn_End(g_zenv.ppu);
  GameHook_GroundTilesEnd();
  GameHook_HandheldViewEnd(g_zenv.ppu);
  GameHook_CorrectedTilesEnd(g_zenv.ppu);
  GameHook_FluidCoverEnd();
  GameHook_LightSceneEnd(g_zenv.ppu);
  GameHook_HdWeatherEnd(g_zenv.ppu);
  GameHook_DimFlashesEnd(g_zenv.ppu);
  // After the draw, so the OAM and the rasteriser's own account of what it drew describe the same frame.
  GameHook_CaptureOamFrame();
  GameHook_HideSpaceBeyondWallsDone();
  GameHook_LooksEnd(g_zenv.ppu);
  GameHook_ReplaceDrawEnd(g_zenv.ppu);
  GameHook_DrawnPictureEnd(g_zenv.ppu);
  GameHook_DialogHighlightDrawEnd();
}

void HdmaSetup(uint32 addr6, uint32 addr7, uint8 transfer_unit, uint8 reg6, uint8 reg7, uint8 indirect_bank) {
  Dma *dma = g_zenv.dma;
  if (addr6) {
    dma_write(dma, DMAP6, transfer_unit);
    dma_write(dma, BBAD6, reg6);
    dma_write(dma, A1T6L, addr6);
    dma_write(dma, A1T6H, addr6 >> 8);
    dma_write(dma, A1B6, addr6 >> 16);
    dma_write(dma, DAS60, indirect_bank);
  }
  dma_write(dma, DMAP7, transfer_unit);
  dma_write(dma, BBAD7, reg7);
  dma_write(dma, A1T7L, addr7);
  dma_write(dma, A1T7H, addr7 >> 8);
  dma_write(dma, A1B7, addr7 >> 16);
  dma_write(dma, DAS70, indirect_bank);
}

static void ZeldaInitializationCode() {
  zelda_snes_dummy_write(NMITIMEN, 0);
  zelda_snes_dummy_write(HDMAEN, 0);
  zelda_snes_dummy_write(MDMAEN, 0);

  Sound_LoadIntroSongBank();

  Startup_InitializeMemory();

  animated_tile_data_src = 0xa680;
  dma_source_addr_9 = 0xb280;
  dma_source_addr_14 = 0xb280 + 0x60;
  zelda_snes_dummy_write(NMITIMEN, 0x81);
}

// Tall-screen sprite support — see types.h. extraTopBottom is copied into g_oam_tall_budget at config
// time (emscripten_main.c / main.c); g_oam_y_high carries the per-slot Y-high bit for the 9-bit OAM Y.
uint16 g_oam_tall_budget;
uint16 g_oam_wide_budget;
uint8 g_oam_y_high[128];
uint8 g_oam_x_high[128];  // see types.h — signed high X bits (above the stock 9) for wide views
uint8 g_oam_player[128];  // see types.h — which slots are the player's own body, for the private palette
uint8 g_sprite_in_band[16];  // see types.h: idle-AI band flag, one entry per SPRITE slot, not OAM slot

static void ClearOamBuffer() {  // 80841e
  EnemyBurn_Clear();
  for (int i = 0; i < 128; i++) {
    oam_buf[i].y = 0xf0;
    g_oam_y_high[i] = 0;  // reset each frame; OAM helpers set it for tall sprites this frame
    g_oam_x_high[i] = 0;  // reset each frame; OAM helpers set it for wide sprites this frame
    g_oam_player[i] = 0;  // reset each frame; the player OAM builder marks its own slots
  }
  for (int i = 0; i < 16; i++)
    g_sprite_in_band[i] = 0;  // reset each frame; recomputed per sprite slot from position
}

static void ZeldaRunGameLoop() {
  frame_counter++;
  ClearOamBuffer();
  Module_MainRouting();
  NMI_PrepareSprites();
  nmi_boolean = 0;
}

void ZeldaInitialize() {
  g_zenv.dma = dma_init(NULL);
  g_zenv.ppu = ppu_init();
  g_zenv.ram = g_ram;
  g_zenv.sram = (uint8*)calloc(8192, 1);
  g_zenv.vram = g_zenv.ppu->vram;
  g_zenv.player = SpcPlayer_Create();
  SpcPlayer_Initialize(g_zenv.player);
  dma_reset(g_zenv.dma);
  ppu_reset(g_zenv.ppu);
}

static void ZeldaRunPolyLoop() {
  if (intro_did_run_step && !nmi_flag_update_polyhedral) {
    Poly_RunFrame();
    intro_did_run_step = 0;
    nmi_flag_update_polyhedral = 0xff;
  }
}

void ZeldaRunFrameInternal(uint16 input, int run_what) {
  GameHook_FluidDoorPad(input);
  if (animated_tile_data_src == 0)
    ZeldaInitializationCode();

  if (run_what & 2)
    ZeldaRunPolyLoop();
  if (run_what & 1)
    ZeldaRunGameLoop();
  Interrupt_NMI(input);
}


static int IncrementCrystalCountdown(uint8 *a, int v) {
  int t = *a + v;
  *a = t;
  return t >> 8;
}

int frame_ctr_dbg;

static void Startup_InitializeMemory() {  // 8087c0
  memset(g_ram + 0x0, 0, 0x2000);
  main_palette_buffer[0] = 0;
  srm_var1 = 0;
  uint8 *sram = g_zenv.sram;
  if (WORD(sram[0x3e5]) != 0x55aa)
    WORD(sram[0x3e5]) = 0;
  if (WORD(sram[0x8e5]) != 0x55aa)
    WORD(sram[0x8e5]) = 0;
  if (WORD(sram[0xde5]) != 0x55aa)
    WORD(sram[0xde5]) = 0;
  INIDISP_copy = 0x80;
  flag_update_cgram_in_nmi++;
}

void ByteArray_AppendVl(ByteArray *arr, uint32 v) {
  for (; v >= 255; v -= 255)
    ByteArray_AppendByte(arr, 255);
  ByteArray_AppendByte(arr, v);
}

void saveFunc(void *ctx_in, void *data, size_t data_size) {
  ByteArray_AppendData((ByteArray *)ctx_in, data, data_size);
}

typedef struct LoadFuncState {
  uint8 *p, *pend;
} LoadFuncState;

void loadFunc(void *ctx, void *data, size_t data_size) {
  LoadFuncState *st = (LoadFuncState *)ctx;
  assert(st->pend - st->p >= data_size);
  memcpy(data, st->p, data_size);
  st->p += data_size;
}

static void InternalSaveLoad(SaveLoadFunc *func, void *ctx) {
  uint8 junk[58] = { 0 };
  func(ctx, junk, 27);
  func(ctx, g_zenv.player->ram, 0x10000);  // apu ram
  func(ctx, junk, 40); // junk
  dsp_saveload(g_zenv.player->dsp, func, ctx); // 3024 bytes of dsp
  func(ctx, junk, 15); // spc junk
  dma_saveload(g_zenv.dma, func, ctx); // 192 bytes of dma state
  ppu_saveload(g_zenv.ppu, func, ctx); // 66619 + 512 + 174
  func(ctx, g_zenv.sram, 0x2000);  // 8192 bytes of sram
  func(ctx, junk, 58); // snes junk
  func(ctx, g_zenv.ram, 0x20000);  // 0x20000 bytes of ram
  func(ctx, junk, 4); // snes junk
}

void ZeldaReset(bool preserve_sram) {
  frame_ctr_dbg = 0;
  dma_reset(g_zenv.dma);
  ppu_reset(g_zenv.ppu);
  memset(g_zenv.ram, 0, 0x20000);
  if (!preserve_sram)
    memset(g_zenv.sram, 0, 0x2000);
  ZeldaApuLock();
  ZeldaRestoreMusicAfterLoad_Locked(true);
  ZeldaApuUnlock();

}

static void LoadSnesState(SaveLoadFunc *func, void *ctx) {
  // Do the actual loading
  ZeldaApuLock();
  InternalSaveLoad(func, ctx);
  memcpy(g_zenv.ram + 0x1DBA0, g_zenv.ram + 0x1b00, 224 * 2); // hdma table was moved

  ZeldaRestoreMusicAfterLoad_Locked(false);
  ZeldaApuUnlock();
}

static void SaveSnesState(SaveLoadFunc *func, void *ctx) {
  memcpy(g_zenv.ram + 0x1b00, g_zenv.ram + 0x1DBA0, 224 * 2); // hdma table was moved
  ZeldaApuLock();
  ZeldaSaveMusicStateToRam_Locked();
  InternalSaveLoad(func, ctx);
  ZeldaApuUnlock();
}

typedef struct StateRecorder {
  uint16 last_inputs;
  uint32 frames_since_last;
  uint32 total_frames;

  // For replay
  uint32 replay_pos, replay_pos_last_complete;
  uint32 replay_frame_counter;
  uint32 replay_next_cmd_at;
  uint8 replay_cmd;
  bool replay_mode;

  ByteArray log;
  ByteArray base_snapshot;
} StateRecorder;

static StateRecorder state_recorder;

void StateRecorder_Init(StateRecorder *sr) {
  memset(sr, 0, sizeof(*sr));
}

void StateRecorder_RecordCmd(StateRecorder *sr, uint8 cmd) {
  int frames = sr->frames_since_last;
  sr->frames_since_last = 0;
  int x = (cmd < 0xc0) ? 0xf : 0x1;
  ByteArray_AppendByte(&sr->log, cmd | (frames < x ? frames : x));
  if (frames >= x)
    ByteArray_AppendVl(&sr->log, frames - x);
}

void StateRecorder_Record(StateRecorder *sr, uint16 inputs) {
  uint16 diff = inputs ^ sr->last_inputs;
  if (diff != 0) {
    sr->last_inputs = inputs;
    //    printf("0x%.4x %d: ", diff, sr->frames_since_last);
    //    size_t lb = sr->log.size;
    for (int i = 0; i < 12; i++) {
      if ((diff >> i) & 1)
        StateRecorder_RecordCmd(sr, i << 4);
    }
    //    while (lb < sr->log.size)
    //      printf("%.2x ", sr->log.data[lb++]);
    //    printf("\n");
  }
  sr->frames_since_last++;
  sr->total_frames++;
}

void StateRecorder_RecordPatchByte(StateRecorder *sr, uint32 addr, const uint8 *value, int num) {
  assert(addr < 0x20000);

  //  printf("%d: PatchByte(0x%x, 0x%x. %d): ", sr->frames_since_last, addr, *value, num);
  //  size_t lb = sr->log.size;
  int lq = (num - 1) <= 3 ? (num - 1) : 3;
  StateRecorder_RecordCmd(sr, 0xc0 | (addr & 0x10000 ? 2 : 0) | lq << 2);
  if (lq == 3)
    ByteArray_AppendVl(&sr->log, num - 1 - 3);
  ByteArray_AppendByte(&sr->log, addr >> 8);
  ByteArray_AppendByte(&sr->log, addr);
  for (int i = 0; i < num; i++)
    ByteArray_AppendByte(&sr->log, value[i]);
  //  while (lb < sr->log.size)
  //    printf("%.2x ", sr->log.data[lb++]);
  //  printf("\n");
}

void ReadFromFile(FILE *f, void *data, size_t n) {
  if (fread(data, 1, n, f) != n)
    Die("fread failed\n");
}

void StateRecorder_Load(StateRecorder *sr, FILE *f, bool replay_mode) {
  // todo: fix robustness on invalid data.
  uint32 hdr[8] = { 0 };
  ReadFromFile(f, hdr, sizeof(hdr));

  assert(hdr[0] == 1);

  sr->total_frames = hdr[1];
  ByteArray_Resize(&sr->log, hdr[2]);
  ReadFromFile(f, sr->log.data, sr->log.size);
  sr->last_inputs = hdr[3];
  sr->frames_since_last = hdr[4];

  ByteArray_Resize(&sr->base_snapshot, (hdr[5] & 1) ? hdr[6] : 0);
  ReadFromFile(f, sr->base_snapshot.data, sr->base_snapshot.size);

  sr->replay_next_cmd_at = 0;

  sr->replay_mode = replay_mode;
  if (replay_mode) {
    sr->frames_since_last = 0;
    sr->last_inputs = 0;
    sr->replay_pos = sr->replay_pos_last_complete = 0;
    sr->replay_frame_counter = 0;
    // Load snapshot from |base_snapshot_|, or reset if empty.

    if (sr->base_snapshot.size) {
      LoadFuncState state = { sr->base_snapshot.data, sr->base_snapshot.data + sr->base_snapshot.size };
      LoadSnesState(&loadFunc, &state);
      assert(state.p == state.pend);
    } else {
      ZeldaReset(false);
    }
  } else {
    // Resume replay from the saved position?
    sr->replay_pos = sr->replay_pos_last_complete = hdr[5] >> 1;
    sr->replay_frame_counter = hdr[7];
    sr->replay_mode = (sr->replay_frame_counter != 0);

    ByteArray arr = { 0 };
    ByteArray_Resize(&arr, hdr[6]);
    ReadFromFile(f, arr.data, arr.size);
    LoadFuncState state = { arr.data, arr.data + arr.size };
    LoadSnesState(&loadFunc, &state);
    ByteArray_Destroy(&arr);
    assert(state.p == state.pend);
  }
}

void StateRecorder_Save(StateRecorder *sr, FILE *f) {
  uint32 hdr[8] = { 0 };
  ByteArray arr = { 0 };
  SaveSnesState(&saveFunc, &arr);
  assert(sr->base_snapshot.size == 0 || sr->base_snapshot.size == arr.size);

  hdr[0] = 1;
  hdr[1] = sr->total_frames;
  hdr[2] = (uint32)sr->log.size;
  hdr[3] = sr->last_inputs;
  hdr[4] = sr->frames_since_last;
  hdr[5] = sr->base_snapshot.size ? 1 : 0;
  hdr[6] = (uint32)arr.size;
  // If saving while in replay mode, also need to persist
  // sr->replay_pos_last_complete and sr->replay_frame_counter
  // so the replaying can be resumed.
  if (sr->replay_mode) {
    hdr[5] |= sr->replay_pos_last_complete << 1;
    hdr[7] = sr->replay_frame_counter;
  }
  fwrite(hdr, 1, sizeof(hdr), f);
  fwrite(sr->log.data, 1, hdr[2], f);
  fwrite(sr->base_snapshot.data, 1, sr->base_snapshot.size, f);
  fwrite(arr.data, 1, arr.size, f);

  ByteArray_Destroy(&arr);
}

void StateRecorder_ClearKeyLog(StateRecorder *sr) {
  printf("Clearing key log!\n");
  sr->base_snapshot.size = 0;
  SaveSnesState(&saveFunc, &sr->base_snapshot);
  ByteArray old_log = sr->log;
  int old_frames_since_last = sr->frames_since_last;
  memset(&sr->log, 0, sizeof(sr->log));
  // If there are currently any active inputs, record them initially at timestamp 0.
  sr->frames_since_last = 0;
  if (sr->last_inputs) {
    for (int i = 0; i < 12; i++) {
      if ((sr->last_inputs >> i) & 1)
        StateRecorder_RecordCmd(sr, i << 4);
    }
  }
  if (sr->replay_mode) {
    // When clearing the key log while in replay mode, we want to keep
    // replaying but discarding all key history up until this point.
    if (sr->replay_next_cmd_at != 0xffffffff) {
      sr->replay_next_cmd_at -= old_frames_since_last;
      sr->frames_since_last = sr->replay_next_cmd_at;
      sr->replay_pos_last_complete = (uint32)sr->log.size;
      StateRecorder_RecordCmd(sr, sr->replay_cmd);
      int old_replay_pos = sr->replay_pos;
      sr->replay_pos = (uint32)sr->log.size;
      ByteArray_AppendData(&sr->log, old_log.data + old_replay_pos, old_log.size - old_replay_pos);
    }
    sr->total_frames -= sr->replay_frame_counter;
    sr->replay_frame_counter = 0;
  } else {
    sr->total_frames = 0;
  }
  ByteArray_Destroy(&old_log);
  sr->frames_since_last = 0;
}

uint16 StateRecorder_ReadNextReplayState(StateRecorder *sr) {
  assert(sr->replay_mode);
  while (sr->frames_since_last >= sr->replay_next_cmd_at) {
    int replay_pos = sr->replay_pos;
    if (replay_pos != sr->replay_pos_last_complete) {
      // Apply next command
      sr->frames_since_last = 0;
      if (sr->replay_cmd < 0xc0) {
        sr->last_inputs ^= 1 << (sr->replay_cmd >> 4);
      } else if (sr->replay_cmd < 0xd0) {
        int nb = 1 + ((sr->replay_cmd >> 2) & 3);
        uint8 t;
        if (nb == 4) do {
          nb += t = sr->log.data[replay_pos++];
        } while (t == 255);
        uint32 addr = ((sr->replay_cmd >> 1) & 1) << 16;
        addr |= sr->log.data[replay_pos++] << 8;
        addr |= sr->log.data[replay_pos++];
        do {
          g_ram[addr & 0x1ffff] = sr->log.data[replay_pos++];
        } while (addr++, --nb);
      } else {
        assert(0);
      }
    }
    sr->replay_pos_last_complete = replay_pos;
    if (replay_pos >= sr->log.size) {
      sr->replay_pos = replay_pos;
      sr->replay_next_cmd_at = 0xffffffff;
      break;
    }
    // Read the next one
    uint8 cmd = sr->log.data[replay_pos++], t;
    int mask = (cmd < 0xc0) ? 0xf : 0x1;
    int frames = cmd & mask;
    if (frames == mask) do {
      frames += t = sr->log.data[replay_pos++];
    } while (t == 255);
    sr->replay_next_cmd_at = frames;
    sr->replay_cmd = cmd;
    sr->replay_pos = replay_pos;
  }
  sr->frames_since_last++;
  // Turn off replay mode after we reached the final frame position
  if (++sr->replay_frame_counter >= sr->total_frames) {
    sr->replay_mode = false;
  }
  return sr->last_inputs;
}

void StateRecorder_StopReplay(StateRecorder *sr) {
  if (!sr->replay_mode)
    return;
  sr->replay_mode = false;
  sr->total_frames = sr->replay_frame_counter;
  sr->log.size = sr->replay_pos_last_complete;
}

#ifdef _DEBUG
// This can be used to read inputs from a text file for easier debugging
int InputStateReadFromFile() {
  static FILE *f;
  static uint32 next_ts, next_keys, cur_keys;
  char buf[64];
  char keys[64];

  while (state_recorder.total_frames == next_ts) {
    cur_keys = next_keys;
    if (!f)
      f = fopen("boss_bug.txt", "r");
    if (fgets(buf, sizeof(buf), f)) {
      if (sscanf(buf, "%d: %s", &next_ts, keys) == 1) keys[0] = 0;
      int i = 0;
      for (const char *s = keys; *s; s++) {
        static const char kKeys[] = "AXsSUDLRBY";
        const char *t = strchr(kKeys, *s);
        assert(t);
        i |= 1 << (t - kKeys);
      }
      next_keys = i;
    } else {
      next_ts = 0xffffffff;
    }
  }

  return cur_keys;
}
#endif

// WRAM address of each gate word, indexed the same way as g_wanted_gate_words. Frozen order: a save
// state carries raw WRAM and a replay patches these exact offsets, so index i must keep its address.
static const uint16 kGateWordRamAddr[kGateWordCount] = {
  kRam_Features0, kRam_Features1, kRam_Features2,
  kRam_Features3, kRam_Features4, kRam_Features5,
  kRam_Features6,
};

// The gap we borrow ends where the game's own variables resume, at spotlight_var3.
_Static_assert(kRam_Features5 + 4 <= 0x670, "gate words must stay inside the unused 0x648-0x66f gap");
_Static_assert(kRam_Features6 >= kRam_HandheldEnd && kRam_Features6 + 4 <= 0xe800, "the seventh gate word must stay between the handheld options and the 3D buffers");

// Vanilla Safe parity mask, one entry per gate word (same indexing as kGateWordRamAddr): the bits that
// diverge from stock cartridge behavior and so must be forced off whenever kFeatures3_VanillaSafe is set.
// Hand-written today; a later codegen pass should emit this from FeatureDef.affectsVanillaParity
// (shared/features/feature-registry.ts / bundle-fixes.generated.ts) so the two can't drift apart. This is
// the un-bypassable half of the lock: the TS resolver (shared/features/resolve-gates.ts) is the normal
// path, but the INI loader and any future embedder write these words directly, so the mask is enforced
// again here regardless of what set it.
static const uint32 kGateWordParityMask[kGateWordCount] = {
  // features0: every currently-defined bit, with no exemptions. The test is not "does it change what
  // the game computes" but "does it touch the vendored game code at all": Haptics and DeveloperTools
  // both only observe, yet both have GameHook_* call sites compiled into vendored sources (haptics
  // across ancilla.c/player.c/sprite.c/overworld.c/sprite_main.c, developer tools at misc.c's
  // GameHook_ModuleFrameEnd), so under Vanilla Safe both are a divergence, harmless or not.
  //
  // DeveloperTools used to be exempt here, justified by "it never changes what the game computes".
  // That reason was wrong about the code and, worse, it is the wrong test: applied to any other
  // observational feature it exempts that one too, which is how TrackerNotifications ended up
  // wrongly exempt as well. Consequence worth knowing: under Vanilla Safe the developer surfaces
  // (navigation, simulator, inspector) read nothing, and their widgets show the standard overlay
  // saying so rather than silently reporting empty results.
  kFeatures0_DeveloperTools | kFeatures0_Haptics | kFeatures0_ExtendScreen64 | kFeatures0_SwitchLR | kFeatures0_TurnWhileDashing | kFeatures0_MirrorToDarkworld |
  kFeatures0_CollectItemsWithSword | kFeatures0_BreakPotsWithSword | kFeatures0_DisableLowHealthBeep |
  kFeatures0_SkipIntroOnKeypress | kFeatures0_ShowMaxItemsInYellow | kFeatures0_MoreActiveBombs |
  kFeatures0_WidescreenVisualFixes | kFeatures0_CarryMoreRupees | kFeatures0_MiscBugFixes |
  kFeatures0_CancelBirdTravel | kFeatures0_GameChangingBugFixes | kFeatures0_SwitchLRLimit |
  kFeatures0_DimFlashes | kFeatures0_DisableTelepathy | kFeatures0_CameraLockToViewport |
  kFeatures0_PerGroupVolume | kFeatures0_PauseOffscreenAI | kFeatures0_ExtendedRendering |
  kFeatures0_LinearWorldTilemap | kFeatures0_Ultrawide | kFeatures0_TallRender | kFeatures0_SmoothTransitions |
  kFeatures0_InventoryReorder | kFeatures0_SecondaryItemSlots | kFeatures0_AutoSkipDialog |
  kFeatures0_PrefillFileName,

  // features1: all 32 split bug-fix bits (features_bugfixes.h) are affectsVanillaParity: true in
  // bundle-fixes.generated.ts and the word is fully packed with no unused bits, so the mask is total.
  0xFFFFFFFFu,

  // features2: the 11 split bug-fix bits in use (bits 0-10), plus the hand-authored bits allocated downward
  // from bit 31 (features.h). Both widescreen bits change what the game computes — the play area moves the
  // sprite spawn, spawner-activity and room-clear windows off the original 256x224 area, and the idle-AI
  // bit lets a sprite outside the active section keep animating — so Vanilla Safe forces both off.
  // AllowDiving is left out on purpose: it rides with the extra dungeon, which is added content, and
  // that dungeon's water room cannot be crossed without it.
  kFeatures2_SkipRoomTagsDuringStaircaseTransition | kFeatures2_SkipDungeonUpdateAfterModuleExit |
  kFeatures2_KholdstareShellPaletteRange | kFeatures2_PreserveGlovesColorOnGearReload |
  kFeatures2_SuperBombClearFollowerOnExplode | kFeatures2_SuperBombPaletteOnFrameZero |
  kFeatures2_FixPortalMusicRestart | kFeatures2_IcePortalRevealChime |
  kFeatures2_WidescreenLinkHideViaOffscreenY | kFeatures2_SaveMenuLockoutAfterMedallionFix |
  kFeatures2_FixBunnyPaletteAfterMap | kFeatures2_MountainGraphics | kFeatures2_EffectMemoryFix |
  kFeatures2_EnvironmentSprites |
  kFeatures2_WidescreenPlayArea | kFeatures2_WidescreenIdleAI | kFeatures2_TitleOverride |
  kFeatures2_HostMenu | kFeatures2_ModernControls | kFeatures2_LanguageScreens | kFeatures2_MapMemory,

  // features3: cheats (the master + all four per-category permission bits), the randomizer item-override
  // table, tracker notifications, the custom player sprite/palette, and the HUD override all diverge
  // from stock behavior. TrackerNotifications is included here even though its own host-call never
  // changes what the game computes, because its call site — GameHook_NotifyItemReceived, from
  // Link_ReceiveItem() — is woven into vendored player.c, the same "anything that touches that code is
  // a divergence" rule Haptics gets above. kFeatures3_VanillaSafe itself is excluded — masking its own
  // enable bit would be self-defeating.
  kFeatures3_CheatsEnabled | kFeatures3_CheatIgnoreCollision | kFeatures3_CheatItemGrant |
  kFeatures3_CheatStats | kFeatures3_CheatCombat | kFeatures3_ItemOverrides |
  kFeatures3_TrackerNotifications | kFeatures3_PlayerSpriteOverride | kFeatures3_HudOverride |
  kFeatures3_ReceiptExport | kFeatures3_ReceiptMessages | kFeatures3_NpcOverrides |
  kFeatures3_DropOverrides | kFeatures3_StandingOverrides | kFeatures3_ScriptedGrants | kFeatures3_CapacityProfile |
  kFeatures3_ColoredRupees | kFeatures3_ItemSheen | kFeatures3_PrizeShuffle | kFeatures3_ShopOverrides |
  kFeatures3_PondPlan | kFeatures3_GearArt | kFeatures3_DungeonItemGrants | kFeatures3_RetroBow |
  kFeatures3_ArcheryNeedsBow | kFeatures3_DialogControls,

  // features4: the item-power switches, the wish ponds' plan, and the gameplay settings that share
  // the word. Every bit is a divergence from the unmodified game, so all of them are stripped by
  // Vanilla Safe.
  kFeatures4_NoFairyCatching | kFeatures4_NoByrnaBarrierGuard | kFeatures4_CapeDoubleMagic |
  kFeatures4_SilverArrowsBossOnly | kFeatures4_NoPowderFairy | kFeatures4_HammerWakesTablets |
  kFeatures4_SwordlessMedallions | kFeatures4_PullableCurtains | kFeatures4_HammerHurtsLastFight |
  kFeatures4_HammerBreaksSeal | kFeatures4_RodLightsDarkRoom | kFeatures4_MedallionLightsDarkRoom |
  kFeatures4_RedCaneLightsDarkRoom | kFeatures4_WishPondPlan | kFeatures4_WallmastersStayDefeated |
  kFeatures4_WalkSpeedMask | kFeatures4_ClearOldRoomEnemies,

  // features5: the capacity pickup bonus rewrites what a borrowed receipt pays out, and every story
  // field makes a gate read a recorded event instead of the item the game reads, so Vanilla Safe
  // strips all of it: a zero word is the unmodified game.
  kFeatures5_CapacityBonus | kFeatures5_StoryMask | kFeatures5_ApOnline | kFeatures5_ApDeathLink |
  kFeatures5_QuietMask,

  // features6: gameplay settings.
  kFeatures6_StatuesAnyWay,
};

// Host-side reactions that must fire the instant a gate word changes, keyed by gate-word index. Kept
// out of SyncGateWords so that loop stays a pure memory sync.
//
// The ignore-collision cheat byte used to get a special case here (force it to 0 whenever its gate
// went off), but that only covered a gate-word change — it did nothing for a loaded save state, which
// clobbers WRAM without ever touching a gate word. That whole class of cheat-owned WRAM byte now has
// its own reconcile, SyncCheatWram() below, called every frame alongside SyncGateWords() rather than
// only on a gate change; the old force-to-zero behavior is folded into that byte's wanted-value getter
// (GameHook_GetWantedIgnoreCollision in cheats.c) instead of living here as a second mechanism.
static void GateWordSideEffects(int i, uint32 wanted) {
  // Push the per-group-volume gate to the audio core here (the one place gates change) so a live
  // toggle applies at once and dsp.c stays free of game-RAM reads.
  if (i == 0 && g_zenv.player)
    dsp_setPerGroupVolumeEnabled(g_zenv.player->dsp, (wanted & kFeatures0_PerGroupVolume) != 0);

  // The HUD/pause hide masks are RECONCILED from the gate rather than undone, so this has to run after
  // the new word is in WRAM: HudOverride_Sync reads the gate to decide whether hiding is still allowed,
  // and running it a moment earlier would just re-apply the hide it is meant to lift. The player-sprite
  // teardown is the opposite case and runs before the write, in GateWordTeardown below.
  if (i == 3 && !(wanted & kFeatures3_HudOverride))
    HudOverride_Restore();

  // Dropping the hold has no ordering requirement: GameHook_HostMenuHolds re-reads the gate every
  // frame, so the hold is already released by the time this runs.
  if (i == 2 && !(wanted & kFeatures2_HostMenu))
    HostMenu_Restore();

  if (i == 2)
    GameHook_LanguageScreensGate((wanted & kFeatures2_LanguageScreens) != 0);
}

// Undo for bits that are about to CLEAR, run while the OLD word is still in WRAM, i.e. while the gate
// those features answer to still reads open.
//
// The order is the contract: put the feature back the way it was, THEN close the gate. Reversed, any
// restore path that consults its own gate becomes a silent no-op and the feature is stranded on screen
// with no way left to reach it. PlayerSprite_Restore happens to test its own bookkeeping rather than
// the gate today, so it would survive either order, but relying on that makes the correctness of a
// teardown depend on an implementation detail of the thing being torn down.
static void GateWordTeardown(int i, uint32 current, uint32 wanted) {
  if (i != 3)
    return;
  uint32 closing = current & ~wanted;
  if (closing & kFeatures3_PlayerSpriteOverride)
    PlayerSprite_Restore(true);
}

// One entry per cheat-owned WRAM byte that must survive a full-RAM restore (save-state load, and any
// future embedder that does the same). Mirrors kGateWordRamAddr/g_wanted_gate_words for gate words:
// |wanted| resolves the desired value for this frame (gate included), and SyncCheatWram() below writes
// it into WRAM only on mismatch. Add a new self-healing cheat byte by adding one row here.
typedef struct {
  uint16 addr;              // WRAM offset, matching the vendored macro in variables.h
  uint8 (*wanted)(void);    // Resolves this frame's desired byte value, gate included
} CheatWramSlot;

static const CheatWramSlot kCheatWramSlots[] = {
  { 0x37F, GameHook_GetWantedIgnoreCollision },  // cheatWalkThroughWalls
  { kRam_OriginalQuirks, OriginalQuirks_WantedByte },  // the first Japanese version's behaviour
  { kRam_OpenWorld, OpenWorld_WantedByte },      // the switches of an open world
  { kRam_GroveGames, GameHook_GroveWantedByte },  // the games in the clearing of the flute boy
};

// Re-asserts each cheat-owned WRAM byte from its host-side wanted value (see game-hooks/cheats.c),
// exactly like SyncGateWords does for the gate words. Runs every frame so a save-state restore can
// clobber the byte and the very next frame writes it right back — nothing "reapplies cheats on load"
// as a special case, because there is no load-specific code path here at all.
static void SyncCheatWram(void) {
  for (int i = 0; i < (int)(sizeof(kCheatWramSlots) / sizeof(kCheatWramSlots[0])); i++)
    ZeldaWriteCheatByte(kCheatWramSlots[i].addr, kCheatWramSlots[i].wanted());
}

// The single write primitive every cheat-owned WRAM byte goes through, whether it comes from the
// table above or from a hook that has to decide more than one byte at a time (game-hooks'
// CheatLighting_Sync). Writes only on mismatch and records the patch, so a replay reproduces the
// same bytes frame-for-frame and an unchanged byte costs nothing.
void ZeldaWriteCheatByte(uint16 addr, uint8 value) {
  uint8 *byte = &g_ram[addr];
  if (*byte == value) return;
  *byte = value;
  StateRecorder_RecordPatchByte(&state_recorder, addr, byte, 1);
}

// Copy each changed gate word into WRAM, mirror it into the emulator's RAM, and record the patch in the
// replay log so a replay reproduces the same gate state frame-for-frame. Table-driven so opening a new
// gate segment is one row in kGateWordRamAddr rather than another copy of this block.
//
// Vanilla Safe enforcement lives here, not in the TS bridge: this is the one place every gate word is
// actually written, regardless of whether it came from the live settings push, the INI loader at boot, or
// some future embedder — so masking here is un-bypassable in a way a TS-only check never could be (one
// stray WasmSetFeatures ccall would otherwise defeat it).
static void SyncGateWords(void) {
  bool vanillaSafe = (g_wanted_gate_words[3] & kFeatures3_VanillaSafe) != 0;
  bool split_item_numbers = ItemNumbers_Split();
  for (int i = 0; i < kGateWordCount; i++) {
    uint32 *word = (uint32 *)(g_ram + kGateWordRamAddr[i]);
    uint32 wanted = g_wanted_gate_words[i];
    if (vanillaSafe)
      wanted &= ~(kGateWordParityMask[i] | GameHook_ParityMask(i));
    if (*word == wanted)
      continue;
    GateWordTeardown(i, *word, wanted);
    *word = wanted;
    StateRecorder_RecordPatchByte(&state_recorder, kGateWordRamAddr[i], (uint8 *)word, 4);
    GateWordSideEffects(i, *word);
  }
  ItemNumbers_Follow(split_item_numbers);
}

// See the doc comment on the declaration in features.h: the WRAM value SyncGateWords last wrote for
// |index|, as opposed to g_wanted_gate_words[index] which is whatever was last requested and may have
// been stripped by the Vanilla Safe mask before it ever reached WRAM.
uint32 ZeldaGetEffectiveGateWord(int index) {
  if ((unsigned)index >= (unsigned)kGateWordCount)
    return 0;
  return *(uint32 *)(g_ram + kGateWordRamAddr[index]);
}

bool ZeldaRunFrame(int inputs) {

  // Up/down and left/right cannot be pressed at the same time, unless the player asked for it.
  inputs = GameHook_PadDirections(inputs);

  frame_ctr_dbg++;

  bool is_replay = state_recorder.replay_mode;

  // Either copy state or apply state
  if (is_replay) {
    inputs = StateRecorder_ReadNextReplayState(&state_recorder);
  } else {
    //    input_state = InputStateReadFromFile();
    StateRecorder_Record(&state_recorder, inputs);

    // This is whether APUI00 is true or false, this is used by the ancilla code.
    uint8 apui00 = ZeldaIsMusicPlaying();
    if (apui00 != g_ram[kRam_APUI00]) {
      g_ram[kRam_APUI00] = apui00;
      StateRecorder_RecordPatchByte(&state_recorder, 0x648, &apui00, 1);
    }

    if (animated_tile_data_src != 0) {
      // Whenever we're no longer replaying, we'll remember what bugs were fixed,
      // but only if game is initialized.
      if (g_ram[kRam_BugsFixed] < kBugFix_Latest) {
        g_ram[kRam_BugsFixed] = kBugFix_Latest;
        StateRecorder_RecordPatchByte(&state_recorder, kRam_BugsFixed, &g_ram[kRam_BugsFixed], 1);
      }

      // Every gate segment syncs + records identically, so one table-driven pass covers them all.
      SyncGateWords();

      // Must run after SyncGateWords(): the cheat gate words it reads (via CheatGate() in cheats.c)
      // need to already reflect this frame's wanted state, not whatever a save-state load restored.
      SyncCheatWram();
      // The options of the handheld version, one byte each (core/game-hooks/handheld).
      Handheld_Sync();
      // Same ordering requirement: reads the HUD-override gate SyncGateWords() just latched.
      HudOverride_Sync();
      // Same again: the dark-room lighting cheat tests the master cheat switch this frame.
      CheatLighting_Sync();
    }
  }

  int run_what;
  if (g_ram[kRam_BugsFixed] < kBugFix_PolyRenderer) {
    // A previous version of this code alternated the game loop with
    // the poly renderer.
    run_what = (is_nmi_thread_active && thread_other_stack != 0x1f31) ? 2 : 1;
  } else {
    // The snes seems to let poly rendering run for a little
    // while each fram until it eventually completes a frame.
    // Simulate this by rendering the poly every n:th frame.
    run_what = (is_nmi_thread_active && IncrementCrystalCountdown(&g_ram[kRam_CrystalRotateCounter], virq_trigger)) ? 3 : 1;
  }

  if (!HandheldPad_Sleeps(&inputs)) ZeldaRunFrameInternal(inputs, run_what);

  ZeldaPushApuState();

  return is_replay;
}

void ZeldaSetLanguage(const char *language) {
  static const uint8 kDefaultConf[3] = { 0, 0, 0 };
  MemBlk found = { kDefaultConf, 3 };
  if (language) {
    size_t n = strlen(language);
    for (int i = 0; ; i++) {
      MemBlk mb = kDialogueMap(i);
      if (mb.ptr == 0) {
        fprintf(stderr, "Unable to find language '%s'\n", language);
        break;
      }
      MemBlk name = FindIndexInMemblk(mb, 0);
      if (name.size == n && !memcmp(name.ptr, language, n)) {
        found = FindIndexInMemblk(mb, 1);
        break;
      }
    }
  }
  g_zenv.dialogue_blk = kDialogue(found.ptr[0]);
  g_zenv.dialogue_font_blk = kDialogueFont(found.ptr[1]);
  g_zenv.dialogue_flags = found.ptr[2];
  GameHook_LanguageScreens(language);
}


static const char *const kReferenceSaves[] = {
  "Chapter 1 - Zelda's Rescue.sav",
  "Chapter 2 - After Eastern Palace.sav",
  "Chapter 3 - After Desert Palace.sav",
  "Chapter 4 - After Tower of Hera.sav",
  "Chapter 5 - After Hyrule Castle Tower.sav",
  "Chapter 6 - After Dark Palace.sav",
  "Chapter 7 - After Swamp Palace.sav",
  "Chapter 8 - After Skull Woods.sav",
  "Chapter 9 - After Gargoyle's Domain.sav",
  "Chapter 10 - After Ice Palace.sav",
  "Chapter 11 - After Misery Mire.sav",
  "Chapter 12 - After Turtle Rock.sav",
  "Chapter 13 - After Ganon's Tower.sav",
};

void SaveLoadSlot(int cmd, int which) {
  char name[128];
  if (which & 256) {
    if (cmd == kSaveLoad_Save)
      return;
    sprintf(name, "saves/ref/%s", kReferenceSaves[which - 256]);
  } else {
    sprintf(name, "saves/save%d.sav", which);
  }
  FILE *f = fopen(name, cmd != kSaveLoad_Save ? "rb" : "wb");
  if (f) {
    printf("*** %s slot %d\n",
      cmd == kSaveLoad_Save ? "Saving" : cmd == kSaveLoad_Load ? "Loading" : "Replaying", which);

    if (cmd != kSaveLoad_Save)
      StateRecorder_Load(&state_recorder, f, cmd == kSaveLoad_Replay);
    else
      StateRecorder_Save(&state_recorder, f);

    fclose(f);

    // A quicksave Load resumes live from the restored snapshot (not a TAS replay). Reset the recorder to a
    // fresh baseline of the loaded state: this drops the pre-load input/feature log so it can never desync,
    // and makes any post-load feature-flag change (current settings re-applied) a clean live patch rather
    // than an out-of-place edit in a stale replay stream. This is what decouples save states from settings:
    // a save made under one feature set loads cleanly under any other. (Reference Replays keep their log.)
    if (cmd == kSaveLoad_Load) {
      state_recorder.replay_mode = false;
      StateRecorder_ClearKeyLog(&state_recorder);
    }
  }
}

typedef struct StateRecoderMultiPatch {
  uint32 count;
  uint32 addr;
  uint8 vals[256];
} StateRecoderMultiPatch;


void StateRecoderMultiPatch_Init(StateRecoderMultiPatch *mp) {
  mp->count = mp->addr = 0;
}

void StateRecoderMultiPatch_Commit(StateRecoderMultiPatch *mp) {
  if (mp->count)
    StateRecorder_RecordPatchByte(&state_recorder, mp->addr, mp->vals, mp->count);
}

void StateRecoderMultiPatch_Patch(StateRecoderMultiPatch *mp, uint32 addr, uint8 value) {
  if (mp->count >= 256 || addr != mp->addr + mp->count) {
    StateRecoderMultiPatch_Commit(mp);
    mp->addr = addr;
    mp->count = 0;
  }
  mp->vals[mp->count++] = value;
  g_ram[addr] = value;
}

void PatchCommand(char c) {
  StateRecoderMultiPatch mp;

  StateRecoderMultiPatch_Init(&mp);
  if (c == 'w') {
    StateRecoderMultiPatch_Patch(&mp, 0xf372, 80);  // health filler
    StateRecoderMultiPatch_Patch(&mp, 0xf373, 80);  // magic filler
    //    b.Patch(0x1FE01, 25);
  } else if (c == 'W') {
    StateRecoderMultiPatch_Patch(&mp, 0xf375, 10);  // link_bomb_filler
    StateRecoderMultiPatch_Patch(&mp, 0xf376, 10);  // link_arrow_filler
    uint16 rupees = link_rupees_goal + 100;
    StateRecoderMultiPatch_Patch(&mp, 0xf360, rupees);  // link_rupees_goal
    StateRecoderMultiPatch_Patch(&mp, 0xf361, rupees >> 8);  // link_rupees_goal
  } else if (c == 'k') {
    StateRecorder_ClearKeyLog(&state_recorder);
  } else if (c == 'o') {
    StateRecoderMultiPatch_Patch(&mp, 0xf36f, 1);
  } else if (c == 'l') {
    StateRecorder_StopReplay(&state_recorder);
  } else if (c == 'E') {
    StateRecoderMultiPatch_Patch(&mp, 0x37f, g_ram[0x37f] ^ 1);
  }
  StateRecoderMultiPatch_Commit(&mp);
}


void ZeldaReadSram() {
  FILE *f = fopen("saves/sram.dat", "rb");
  if (f) {
    if (fread(g_zenv.sram, 1, 8192, f) != 8192)
      fprintf(stderr, "Error reading saves/sram.dat\n");
    fclose(f);
  }
}

void ZeldaWriteSram() {
  rename("saves/sram.dat", "saves/sram.bak");
  FILE *f = fopen("saves/sram.dat", "wb");
  if (f) {
    fwrite(g_zenv.sram, 1, 8192, f);
    fclose(f);
  } else {
    fprintf(stderr, "Unable to write saves/sram.dat\n");
  }
}
