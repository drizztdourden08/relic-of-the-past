/* @layer core-game-hooks @kind native */
// Hints on the telepathic tiles (kTelepathicHints_Gate).
//
// Every text box loads its line through one lookup in the dialogue table, by message index. The hook
// below answers that lookup with another line of the same table when the seed armed one for the
// index. The seed's lines are session lines the host appends to the table (receipt_messages.c), so
// the vanilla lines stay where they are and nothing is copied.
//
// dialogue_message_index itself keeps the vanilla value. A save state taken with a box open holds
// the characters already loaded and the vanilla index, so it carries no trace of the seed, and the
// next box asks the table again.
//
// The table is session state the host arms again from the seed. With the bit clear, nothing armed
// for the index, or a line past the end of the table, the lookup keeps the vendored index.
#include "game_hooks_internal.h"
#include "telepathic_hints.h"

enum { kHintSlots = 32 };

typedef struct HintLine {
  uint16 vanilla_id;
  uint16 line_id;
} HintLine;

static HintLine g_hints[kHintSlots];
static int g_hint_count;

EMSCRIPTEN_KEEPALIVE
void WasmClearTelepathicHints(void) {
  g_hint_count = 0;
}

EMSCRIPTEN_KEEPALIVE
int WasmAddTelepathicHint(int vanilla_id, int line_id) {
  bool valid = vanilla_id > 0 && line_id > 0 && line_id <= 0xffff && vanilla_id < line_id;
  if (!valid || g_hint_count == kHintSlots || !DialogueLineExists(line_id))
    return 0;
  g_hints[g_hint_count++] = (HintLine){(uint16)vanilla_id, (uint16)line_id};
  return 1;
}

// messaging.c Text_LoadCharacterBuffer: the line to load (vanilla: the argument).
int GameHook_TelepathicHint(int index) {
  if (!(enhanced_features4 & kTelepathicHints_Gate))
    return index;
  for (int i = 0; i < g_hint_count; i++) {
    if (g_hints[i].vanilla_id == index)
      return DialogueLineExists(g_hints[i].line_id) ? g_hints[i].line_id : index;
  }
  return index;
}
