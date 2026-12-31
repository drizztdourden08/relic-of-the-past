/* @layer core-game-hooks @kind native */
// The buttons on their way into the file select the host draws. See file_select_host.h.
#include "game_hooks_internal.h"
#include "handheld/start_question.h"

enum { kButtonStart = 1 << 3,
       kButtonA = 1 << 8 };

static bool g_press;
static int g_shown_offer;  // the page of the offer the host has drawn
static int g_held;         // buttons that were down while that page was not drawn yet

EMSCRIPTEN_KEEPALIVE
int WasmFileSelectPress(void) {
  g_press = FileSelectHost_On();
  return g_press;
}

// The host has drawn the page that shows this (WasmGetFileSelect, start_places without its count).
EMSCRIPTEN_KEEPALIVE
void WasmFileSelectShown(int asks) {
  g_shown_offer = asks == kAsksNewGame ? kOfferPage_Question : asks == kNoCopy ? kOfferPage_Refused
                                                                               : kOfferPage_None;
}

// The offer of a new game can give up a file, so nobody answers it before its page is on screen. A button
// that was down until then counts only once it has been let go.
static int HoldUntilShown(int inputs) {
  int page = FileSelectHost_On() ? NewGameOffer_Page() : kOfferPage_None;
  if (page == kOfferPage_None) g_shown_offer = kOfferPage_None;
  if (page != kOfferPage_None && page != g_shown_offer) {
    g_held = inputs;
    return 0;
  }
  g_held &= inputs;
  return inputs & ~g_held;
}

int FileSelectHost_Input(int inputs) {
  if (NameEntryHost_TakeEnd()) inputs |= kButtonStart;
  if (g_press && FileSelectHost_On()) inputs |= kButtonA;
  g_press = false;
  return HoldUntilShown(inputs);
}
