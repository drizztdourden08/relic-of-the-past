/* @layer core-game-hooks @kind native */
/**
 * Dialogue of the second cartridge that the base game has no entry for.
 *
 * The cartridge numbers its messages like the base game and appends its own after the last
 * base entry. The app appends lines of its own at the same place (the receipt lines, and the
 * lines and hints of a seed), so a request for a cartridge line carries a bit that no index of
 * the table has. The import stores every message twice, once per command set the text box can
 * read, and this picks the copy the active language reads. The cartridge has no Japanese, so a
 * Japanese set, which writes its letters as byte pairs, reads a third copy the app wrote itself.
 *
 * A line of a mod is served first (mods/mod_lines.h). A request the base set answers is left alone, except the gatekeeper's offer inside the
 * extra dungeon, which may have to name another price.
 *
 * The cartridge speaks English only. The name cards and the gatekeeper have lines of this project
 * in the other languages, which the language bake appends behind the hosts of the grove
 * (packages/asset-extraction/src/text/data/palace-lines). A language without them holds an empty
 * entry there and shows the cartridge's line.
 */
#include "gba_alttp_internal.h"
#include "handheld/text.h"
#include "mods/mod_lines.h"
#include "game_hooks_internal.h"

#include "src/variables.h"

enum {
  kBaseMessages = 397,
  kCartridgeLineBit = 0x4000,
  kSecondCommandSetFlag = 1,
  kJapaneseFlag = 4,
  kOwnLines = kReceiptMsgBase + 37,  // behind the hosts of the grove (grove/grove_talk.c)
};

typedef struct OwnRun {
  uint16 first, count;
} OwnRun;

/* The cartridge's lines the language bake holds, in its order: the name cards, then the gatekeeper. */
static const OwnRun kOwnRuns[] = {{405, 12}, {421, 2}};

/** The line of the language's own set for |entry|, or 0. */
static uint16 OwnLine(uint16 entry) {
  uint16 line = kOwnLines;
  for (int i = 0; i < countof(kOwnRuns); i++) {
    int at = entry - kOwnRuns[i].first;
    if (at >= 0 && at < kOwnRuns[i].count) {
      MemBlk text = FindIndexInMemblk(FindIndexInMemblk(g_zenv.dialogue_blk, 1), (size_t)(line + at));
      return text.size != 0 ? (uint16)(line + at) : 0;
    }
    line += kOwnRuns[i].count;
  }
  return 0;
}

uint16 GbaAlttpCartridgeLine(uint16 entry) {
  if (entry < kBaseMessages)
    return entry;
  uint16 own = OwnLine(entry);
  return own != 0 ? own : entry | kCartridgeLineBit;
}

static MemBlk ActiveMessages(void) {
  if (g_zenv.dialogue_flags & kJapaneseFlag)
    return GbaAlttpAsset(kGbaAssetTextPortJa);
  bool second_set = (g_zenv.dialogue_flags & kSecondCommandSetFlag) != 0;
  return GbaAlttpAsset(second_set ? kGbaAssetTextPortEu : kGbaAssetTextPortUs);
}

void GbaAlttp_ServeDialogueText(MemBlk *text) {
  if (Mods_ServeLine(dialogue_message_index, text))
    return;
  SecondText_Serve(text);
  bool palace = GbaAlttp_IsAvailable() && GbaAlttp_IsExtraDungeonEnabled();
  if (!palace && !GbaAlttpQuestOn())
    return;
  if (!(dialogue_message_index & kCartridgeLineBit)) {
    if (palace && text->ptr != NULL)
      GbaAlttpServeGatekeeperOffer(text);
    return;
  }
  MemBlk found = FindIndexInMemblk(ActiveMessages(), dialogue_message_index & ~kCartridgeLineBit);
  if (found.ptr == NULL || found.size == 0)
    return;
  *text = found;
  if (palace)
    GbaAlttpServeGatekeeperOffer(text);
}
