/* @layer core-game-hooks @kind native */
// The small picture. The game draws its whole frame as ever, and the host shows a window of it that has
// Link in the middle. The window leaves the middle only where the camera has stopped at an edge, so
// every corner of a room can be seen. The layer with the HUD and the text is drawn shifted into the
// window. Menus and maps need the whole frame, so they have no window.
//
// Nothing here writes to the memory of the game, only to the scroll of the layer while it is drawn.
#include "handheld.h"
#include "handheld_view.h"

#include "game_hooks_internal.h"
#include "snes/ppu.h"

enum {
  kWide = 240,
  kTall = 160,
  kFrameWide = 256,
  kFrameTall = 224,
  kLinkMiddleX = 8,
  kLinkMiddleY = 16,
  kTextLayer = 2,
  kTextColumn = 8,    // the layer's first column in the window
  kHudLines = 48,     // lines of the window that hold the HUD
  kHudFrom = 8,       // its first line on the layer
  kTextFromTop = 24,  // how far the text box below the HUD is moved up
  kTextFromLow = 56,  // the same for a box at the foot of the frame
  kLowBox = 0x200,    // places on the layer from here on belong to such a box
  kPlaceMask = 0x3ff,
  kIsWindow = 1 << 16,
};

enum { kItemMenu = 1,
       kDungeonMap = 3,
       kWorldMap = 7,
       kBirdMap = 10 };

static int g_window;
static uint16 g_scroll_x, g_scroll_y;
static bool g_moved;

static bool IsMenuOrMap(void) {
  return submodule_index == kItemMenu || submodule_index == kDungeonMap || submodule_index == kWorldMap || submodule_index == kBirdMap;
}

static bool ShowsPlay(void) {
  switch (main_module_index) {
    case MODULE_PRE_DUNGEON:
    case MODULE_DUNGEON:
    case MODULE_PRE_OVERWORLD:
    case MODULE_OVERWORLD:
    case 10:
    case MODULE_OVERWORLD_SPECIAL_AREA:
    case MODULE_SPOTLIGHT_CLOSE:
    case MODULE_SPOTLIGHT_OPEN:
    case MODULE_PIT_FALL_ENTRANCE:
    case MODULE_BOSS_VICTORY_PENDANT:
    case MODULE_MIRROR_WARP:
    case MODULE_BOSS_VICTORY_CRYSTAL:
    case MODULE_SAVE_AND_QUIT:
    case MODULE_GANON_EMERGES:
      return true;
    case MODULE_MENU:
      return !IsMenuOrMap();
    default:
      return false;
  }
}

static int WindowNow(void) {
  if (!Handheld(kHandheld_HandheldView) || !ShowsPlay())
    return 0;
  int x = (int16)(link_x_coord - BG2HOFS_copy2) + g_camera_lock_shift_x + kLinkMiddleX - kWide / 2;
  int y = (int16)(link_y_coord - BG2VOFS_copy2) + g_camera_lock_shift_y + kLinkMiddleY - kTall / 2;
  return kIsWindow | clampi(y, 0, kFrameTall - kTall) << 8 | clampi(x, 0, kFrameWide - kWide);
}

void GameHook_HandheldViewLine(struct Ppu *ppu, int line) {
  BgLayer *layer = &ppu->bgLayer[kTextLayer];
  if (line == 0) {
    g_window = WindowNow();
    g_scroll_x = layer->hScroll;
    g_scroll_y = layer->vScroll;
    g_moved = g_window != 0;
  }
  if (g_window == 0)
    return;
  int row = line - 1 - ppu->extraTopBottom;
  int in_window = row - (g_window >> 8 & 0xff);
  bool is_low = (text_msgbox_topleft & kPlaceMask) >= kLowBox;
  int down = in_window < kHudLines ? kHudFrom : is_low ? kTextFromLow
                                                       : kTextFromTop;
  layer->hScroll = (uint16)(g_scroll_x + kTextColumn - (g_window & 0xff));
  layer->vScroll = (uint16)(g_scroll_y + in_window + down - row);
}

void GameHook_HandheldViewEnd(struct Ppu *ppu) {
  if (!g_moved)
    return;
  ppu->bgLayer[kTextLayer].hScroll = g_scroll_x;
  ppu->bgLayer[kTextLayer].vScroll = g_scroll_y;
  g_moved = false;
}

// The window of the picture drawn last: bit 16 set, the first line in bits 8 to 15, the first column
// below. 0 for the whole frame.
EMSCRIPTEN_KEEPALIVE
int WasmGetHandheldWindow(void) {
  return g_window;
}
