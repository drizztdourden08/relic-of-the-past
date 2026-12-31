/* @layer core-game-hooks @kind native */
// Who drew what: one record per OAM entry, for a tool that follows a run of the headless core and writes
// down the tiles, places and colors of every character (the records of packages/game-data come from it).
//
// The record uses the seams of the sprite packs (sprite_replace.c) and their rule: the entries that changed
// while a draw ran are that draw's. Nothing is recorded until a tool asks, and the game reads none of it.
#include "game_hooks_internal.h"
#include "sprite_replace.h"
#include "sprite_replace_table.h"

enum {
  kWatchSlots = 128,
  kWatchBytes = kWatchSlots * 4,
  kWatchNobody = 0xff,
  kWatchAncillae = 16,
};

typedef struct WatchOwner {
  uint8 kind, id, subtype, slot;
} WatchOwner;

// One of several figures a single draw makes: its number, 1 and up, and how high it is above the ground.
typedef struct WatchFigure {
  uint8 number, height;
} WatchFigure;

static WatchOwner s_now[kWatchSlots], s_last[kWatchSlots], s_open_owner;
static WatchFigure s_figure_now[kWatchSlots], s_figure_last[kWatchSlots];
static uint8 s_before[kWatchBytes], s_item_bytes[kWatchSlots][4];
static bool s_on, s_open, s_tool, s_light;

bool ReplaceWatch_Open(int kind, int id, int subtype, int slot) {
  if (!s_on || s_open) return false;
  s_open = true;
  s_open_owner = (WatchOwner){(uint8)kind, (uint8)id, (uint8)subtype, (uint8)slot};
  memcpy(s_before, oam_buf, kWatchBytes);
  return true;
}

void ReplaceWatch_Close(void) {
  const uint8 *now = (const uint8 *)oam_buf;
  for (int i = 0; i < kWatchSlots; i++) {
    const uint8 *entry = now + i * 4;
    if (memcmp(entry, s_before + i * 4, 4) == 0) continue;
    if (s_now[i].kind == kReplaceCast_Item && memcmp(entry, s_item_bytes[i], 4) == 0) continue;
    s_now[i] = s_open_owner;
  }
  s_open = false;
}

// Several items can lie side by side, as on a shelf, so each keeps the slot of the draw that made it. The slots
// of the ancillae follow those of the sprites.
static uint8 ItemSlot(void) {
  if (!s_open) return 0;
  return s_open_owner.kind == kReplaceCast_Ancilla ? kWatchAncillae + s_open_owner.slot : s_open_owner.slot;
}

void ReplaceWatch_Item(const OamEnt *from, const OamEnt *to) {
  if (!s_on) return;
  for (const OamEnt *e = from; e < to; e++) {
    int slot = (int)(e - oam_buf);
    if (slot < 0 || slot >= kWatchSlots) continue;
    s_now[slot] = (WatchOwner){kReplaceCast_Item, 0, 0xff, ItemSlot()};
    memcpy(s_item_bytes[slot], e, 4);
  }
}

void ReplaceWatch_Figure(const OamEnt *entry, uint8 number, uint8 height) {
  const int slot = (int)(entry - oam_buf);
  if (s_on && slot >= 0 && slot < kWatchSlots) s_figure_now[slot] = (WatchFigure){number, height};
}

uint8 ReplaceWatch_FigureOf(int slot, int *height) {
  *height = s_figure_last[slot].height;
  return s_figure_last[slot].number;
}

void ReplaceWatch_FrameEnd(void) {
  if (!s_on) return;
  memcpy(s_last, s_now, sizeof(s_last));
  memset(s_now, kWatchNobody, sizeof(s_now));
  memcpy(s_figure_last, s_figure_now, sizeof(s_figure_last));
  memset(s_figure_now, 0, sizeof(s_figure_now));
}

static void Listen(bool tool, bool light) {
  s_tool = tool;
  s_light = light;
  s_on = tool || light;
  s_open = false;
  memset(s_now, kWatchNobody, sizeof(s_now));
  memset(s_last, kWatchNobody, sizeof(s_last));
  memset(s_figure_now, 0, sizeof(s_figure_now));
  memset(s_figure_last, 0, sizeof(s_figure_last));
}

void ReplaceWatch_SetLight(bool on) {
  if (on && !s_light) Listen(s_tool, true);
}

const uint8 *ReplaceWatch_Owner(int slot) { return &s_last[slot].kind; }

// Starts the record when |on| is set and ends it when it is not. Returns the address of the last frame's
// 128 owners, four bytes each: cast kind, id, subtype and slot, 0xff where nobody drew. 0 without Developer
// Tools.
EMSCRIPTEN_KEEPALIVE
int WasmDevWatchSpriteDraws(int on) {
  if (!(g_wanted_gate_words[0] & kFeatures0_DeveloperTools)) return 0;
  Listen(on != 0, s_light);
  return (int)(uintptr_t)s_last;
}
