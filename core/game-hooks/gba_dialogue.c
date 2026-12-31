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
 */
#include "gba_alttp_internal.h"
#include "mods/mod_lines.h"

#include "src/variables.h"

enum {
  kBaseMessages = 397,
  kCartridgeLineBit = 0x4000,
  kSecondCommandSetFlag = 1,
  kJapaneseFlag = 4,
};

uint16 GbaAlttpCartridgeLine(uint16 entry) {
  return entry < kBaseMessages ? entry : entry | kCartridgeLineBit;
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
  if (!GbaAlttp_IsAvailable() || !GbaAlttp_IsExtraDungeonEnabled())
    return;
  if (!(dialogue_message_index & kCartridgeLineBit)) {
    if (text->ptr != NULL)
      GbaAlttpServeGatekeeperOffer(text);
    return;
  }
  MemBlk found = FindIndexInMemblk(ActiveMessages(), dialogue_message_index & ~kCartridgeLineBit);
  if (found.ptr == NULL || found.size == 0)
    return;
  *text = found;
  GbaAlttpServeGatekeeperOffer(text);
}
