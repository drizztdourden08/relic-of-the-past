/* @layer core-game-hooks @kind native */
// The small picture. The game draws its whole frame as ever, and the host shows a window of it that has
// Link in the middle. The window leaves the middle only where the camera has stopped at an edge, so
// every corner of a room can be seen. The layer with the HUD and the text is drawn shifted into the
// window. Menus and maps need the whole frame, so they have no window.
//
// The window is measured in the game's own 256 by 224 dots. A camera lock shows that part of the scene
// elsewhere in a wide or tall picture, and the window goes with it: one place shows the same at every ratio.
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
  kPlaceBits = 12,  // a place in the answer to the host: its sign is taken out by kPlaceZero
  kPlaceZero = 1 << (kPlaceBits - 1),
  kIsWindow = 1 << (kPlaceBits * 2),
};

enum { kItemMenu = 1,
       kDungeonMap = 3,
       kWorldMap = 7,
       kBirdMap = 10 };

// Where the window and the game's own frame stand in the picture, by the first dot of that frame when nothing
// is shifted.
static bool g_is_window;
static int g_window_x, g_window_y;
static int g_frame_x, g_frame_y;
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

static void PlaceWindow(const Ppu *ppu) {
  g_is_window = Handheld(kHandheld_HandheldView) && ShowsPlay();
  g_frame_x = g_is_window ? ppu->cameraLockShiftX : 0;
  g_frame_y = g_is_window ? ppu->cameraLockShiftY : 0;
  int x = (int16)(link_x_coord - BG2HOFS_copy2) + kLinkMiddleX - kWide / 2;
  int y = (int16)(link_y_coord - BG2VOFS_copy2) + kLinkMiddleY - kTall / 2;
  g_window_x = g_frame_x + clampi(x, 0, kFrameWide - kWide);
  g_window_y = g_frame_y + clampi(y, 0, kFrameTall - kTall);
}

void GameHook_HandheldViewLine(struct Ppu *ppu, int line) {
  BgLayer *layer = &ppu->bgLayer[kTextLayer];
  if (line == 0) {
    PlaceWindow(ppu);
    g_scroll_x = layer->hScroll;
    g_scroll_y = layer->vScroll;
    g_moved = g_is_window;
  }
  if (!g_is_window)
    return;
  int row = line - 1 - ppu->extraTopBottom;
  int in_window = row - g_window_y;
  bool is_low = (text_msgbox_topleft & kPlaceMask) >= kLowBox;
  int down = in_window < kHudLines ? kHudFrom : is_low ? kTextFromLow
                                                       : kTextFromTop;
  layer->hScroll = (uint16)(g_scroll_x + kTextColumn - g_window_x);
  layer->vScroll = (uint16)(g_scroll_y + in_window + down - row);
}

void GameHook_HandheldViewEnd(struct Ppu *ppu) {
  if (!g_moved)
    return;
  ppu->bgLayer[kTextLayer].hScroll = g_scroll_x;
  ppu->bgLayer[kTextLayer].vScroll = g_scroll_y;
  g_moved = false;
}

int GameHook_TextLayerColumn(void) {
  return g_frame_x;
}

int GameHook_TextLayerRow(void) {
  return g_frame_y;
}

// The window of the picture drawn last: bit 24 set, its first line in bits 12 to 23, its first column below,
// each plus 0x800. Both count from the game's own frame and are negative left of it and above it. 0 for the
// whole frame.
EMSCRIPTEN_KEEPALIVE
int WasmGetHandheldWindow(void) {
  return g_is_window ? kIsWindow | (g_window_y + kPlaceZero) << kPlaceBits | (g_window_x + kPlaceZero) : 0;
}
