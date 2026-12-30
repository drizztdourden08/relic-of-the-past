/* @layer core-game-hooks @kind native */
#include "game_hooks_internal.h"
#include "session_marks.h"

// ─── Message box ownership ───
// Which box the player sees is decided once, when a message opens, and held until it closes.
//
// The text engine puts its box on the text layer through the NMI upload, and the same upload path
// takes it off again at the end (RenderText_Draw_Finish). Withholding those uploads is how the host
// box and Skip Dialog keep the native box off screen, and the engine asks on every one of
// them, not once per message. That holds up only while the answer stands still.
//
// It does not stand still. Dialog Box and Skip Dialog are live settings: a player changing either
// with a box already on screen answers one way for the box's own tiles and the other way for its
// tear-down. The tear-down is the only write that ever clears those tiles, so a box drawn under
// "show" and torn down under "hide" stays on the text layer with nothing left that would write over
// it. Every later message is hidden too, so nothing ever repaints there and the frame sits in the
// scene for the rest of the session.
//
// Hiding therefore waits for the next message. Showing takes effect at once: the parts already
// withheld are painted then (dialog_show_native.c), and that same message's tear-down clears them.

// Whether the decision for the message now open has been taken, and what it was.
static SESSION_MARK bool g_decided;
static SESSION_MARK bool g_hidden;
static SESSION_MARK bool g_borderless;
static SESSION_MARK bool g_hidden_for_host;

enum { kRenderState_Tilemap = 2,
       kRenderState_Characters = 3,
       kPackedHidden = 1,
       kPackedBorderless = 2 };

// Called from GameHook_DialogCleared, before the mirror's own gate, so every message resets this
// whatever the feature words say. Text_Initialize_initModuleStateLoop is the one point all of them
// pass through, the game-over menu and the story crawl included.
void DialogSuppress_MessageStarted(void) {
  g_decided = false;
  g_hidden_for_host = false;
  g_borderless = text_render_state >= kRenderState_Tilemap;
}

bool GameHook_DialogSuppressDraw(bool wanted) {
  if (!wanted) {
    bool withheld = DialogSuppress_NativeHidden() && !DialogMirror_Stale();
    g_decided = true;
    g_hidden = false;
    g_hidden_for_host = false;
    if (withheld) DialogShowNative_Repaint(!g_borderless);
    return false;
  }
  if (!g_decided) {
    g_decided = true;
    g_hidden = true;
    g_hidden_for_host = GameHook_DialogNativeHidden();
  }
  return g_hidden;
}

void DialogSuppress_GameOverFrameEnd(void) {
  if (!g_hidden_for_host || HudOverride_DialogHidden()) return;
  if (main_module_index != MODULE_GAME_OVER || !DialogPresence_Active()) return;
  if (text_render_state != kRenderState_Characters || nmi_load_bg_from_vram != 0) return;
  g_hidden_for_host = false;
  g_borderless = true;
  RenderText_Refresh();
}

bool DialogSuppress_NativeHidden(void) {
  return g_decided && g_hidden;
}

// ─── Travelling with a save (dialog_hook_state.c) ───
// The owner of the message that was open when the state was saved. The loaded picture was drawn under
// that decision, so the rest of the message keeps it.
void DialogSuppress_Pack(uint8 *out) {
  out[0] = g_decided;
  out[1] = g_hidden ? kPackedHidden | (g_borderless ? kPackedBorderless : 0) : 0;
}

void DialogSuppress_Unpack(const uint8 *in) {
  g_decided = in[0] != 0;
  g_hidden = in[1] != 0;
  g_borderless = (in[1] & kPackedBorderless) != 0;
  g_hidden_for_host = DialogSuppress_NativeHidden();
}

// ─── Repair ───
// A state saved while a box was stranded carries those tiles in its own VRAM, so the frame comes back
// with it however the core that loads it behaves. The box is told from the room by tile identity: the
// engine's own border tiles sitting on the text layer with no message running is a box nothing is going
// to take down. Filling it with the blank the engine fills is what its tear-down would have written.
//
// The tiles and the fill are kText_BorderTiles (messaging.c), copied here because that table is file
// private to the vendored decompilation. Corners and edges only; the table's middle entry IS the fill.
static const uint16 kBoxBorderTiles[8] = {
  0x28f3,
  0x28f4,
  0x68f3,
  0x28c8,
  0x68c8,
  0xa8f3,
  0xa8f4,
  0xe8f3,
};
// The fill and the span of RenderText_Draw_Finish's own tear-down stripe (0x2E42 words of 0x387F).
enum { kBoxBlankTile = 0x387f,
       kBoxWords = 280,
       kFirstWordTile = 0x3980,
       kWordTiles = 126,
       kVramWords = 0x8000 };

static bool IsBoxBorderTile(uint16 tile) {
  for (int i = 0; i < 8; i++)
    if (tile == kBoxBorderTiles[i]) return true;
  return false;
}

static bool IsWordTile(uint16 tile) {
  return tile >= kFirstWordTile && tile < kFirstWordTile + kWordTiles;
}

static void ClearBox(bool words_count) {
  if (g_zenv.ppu == NULL) return;
  if ((unsigned)text_msgbox_topleft + kBoxWords > kVramWords) return;
  uint16 *box = &g_zenv.ppu->vram[text_msgbox_topleft];
  bool stranded = false;
  for (int i = 0; i < kBoxWords && !stranded; i++)
    stranded = IsBoxBorderTile(box[i]) || (words_count && IsWordTile(box[i]));
  if (!stranded) return;
  for (int i = 0; i < kBoxWords; i++)
    box[i] = kBoxBlankTile;
}

void DialogSuppress_RepairStrandedBox(void) {
  if (messaging_module == 0) ClearBox(false);
}

void DialogSuppress_ClearLoadedBox(void) {
  ClearBox(true);
}
