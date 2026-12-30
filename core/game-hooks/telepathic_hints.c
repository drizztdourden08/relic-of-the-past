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
// The two storytellers of room 0x10e have a line each on the cartridge, 255 in the left half and 257
// in the right half, but the vendored prep gives both the right one's. A seed holds a hint for each,
// so the left half answers with the hint of 255. Without a seed both keep the vendored line.
//
// A line that is about to be shown is told to the host by its index in the table: what the player was
// told, the tracker may show.
//
// The table is session state the host arms again from the seed. With the bit clear, nothing armed
// for the index, or a line past the end of the table, the lookup keeps the vendored index.
#include "game_hooks_internal.h"
#include "seed_refusal.h"
#include "telepathic_hints.h"

enum { kHintSlots = 96,
       kStorytellerPairRoom = 0x10e,
       kLeftStorytellerLine = 255,
       kRightStorytellerLine = 257,
       kRightHalfOfRoom = 0x100 };

typedef struct HintLine {
  uint16 vanilla_id;
  uint16 line_id;
  int room;
} HintLine;

static HintLine g_hints[kHintSlots];
static int g_hint_count;

EMSCRIPTEN_KEEPALIVE
void WasmClearTelepathicHints(void) {
  g_hint_count = 0;
}

EMSCRIPTEN_KEEPALIVE
int WasmAddTelepathicHint(int vanilla_id, int line_id, int room) {
  bool valid = vanilla_id > 0 && line_id > 0 && line_id <= 0xffff && vanilla_id < line_id;
  if (!valid || g_hint_count == kHintSlots || !DialogueLineExists(line_id))
    return SeedRefusal_Tell(kSeedTable_Hints);
  g_hints[g_hint_count++] = (HintLine){(uint16)vanilla_id, (uint16)line_id, room};
  return 1;
}

static int Said(int line_id) {
  EM_ASM({
    if (typeof window !== 'undefined' && window.__onSeedLineSaid) {
      window.__onSeedLineSaid($0);
    } }, line_id);
  return line_id;
}

static bool SaidHere(const HintLine *hint, int line) {
  bool here = hint->room < 0 || (player_is_indoors && dungeon_room_index == hint->room);
  return here && hint->vanilla_id == line;
}

static int CartridgeLine(int index) {
  bool pair = index == kRightStorytellerLine && player_is_indoors && dungeon_room_index == kStorytellerPairRoom;
  return pair && !(link_x_coord & kRightHalfOfRoom) ? kLeftStorytellerLine : index;
}

// messaging.c Text_LoadCharacterBuffer: the line to load (vanilla: the argument).
int GameHook_TelepathicHint(int index) {
  if (!(enhanced_features4 & kTelepathicHints_Gate))
    return index;
  int line = CartridgeLine(index);
  for (int i = 0; i < g_hint_count; i++) {
    if (SaidHere(&g_hints[i], line))
      return DialogueLineExists(g_hints[i].line_id) ? Said(g_hints[i].line_id) : index;
  }
  return index;
}
