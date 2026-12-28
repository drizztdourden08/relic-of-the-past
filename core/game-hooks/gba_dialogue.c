/* @layer core-game-hooks @kind native */
/**
 * Dialogue of the second cartridge that the base game has no entry for.
 *
 * The cartridge numbers its messages like the base game and appends its own after the last
 * base entry, so a request past the end of the base set is one of those. The import stores
 * every message twice, once per command set the text box can read, and this picks the copy
 * the active language reads. A Japanese set writes its letters as byte pairs, which neither
 * copy holds, so nothing is served there and the request stays empty as before.
 *
 * A request the base set answers is left alone, except the gatekeeper's offer inside the
 * extra dungeon, which may have to name another price.
 */
#include "gba_alttp_internal.h"

#include "src/variables.h"

enum {
  kSecondCommandSetFlag = 1,
  kJapaneseFlag = 4,
};

void GbaAlttp_ServeDialogueText(MemBlk *text) {
  if (!GbaAlttp_IsAvailable() || !GbaAlttp_IsExtraDungeonEnabled())
    return;
  if (text->ptr != NULL) {
    GbaAlttpServeGatekeeperOffer(text);
    return;
  }
  if (g_zenv.dialogue_flags & kJapaneseFlag)
    return;
  bool second_set = (g_zenv.dialogue_flags & kSecondCommandSetFlag) != 0;
  MemBlk messages = GbaAlttpAsset(second_set ? kGbaAssetTextPortEu : kGbaAssetTextPortUs);
  MemBlk found = FindIndexInMemblk(messages, dialogue_message_index);
  if (found.ptr != NULL)
    *text = found;
}
