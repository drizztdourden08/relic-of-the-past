/* @layer core-game-hooks @kind native */
// The English text of the second cartridge in the place of the original's.
//
// The import stores the cartridge's messages in the form the text box reads. A message is exchanged
// only while the game runs in the original's own English and only when nobody has touched it: a line of
// a seed, a hint or a set of other names stays. The last seven of the 397 messages are choices and short
// lines that the cartridge gave other numbers to, so those stay the original's.
#include "text.h"

#include "game_hooks_internal.h"
#include "gba_alttp_internal.h"
#include "handheld.h"
#include "src/assets.h"

enum { kSharedMessages = 390,
       kEnglish = 0,
       kLines = 1 };

static bool IsOriginalEnglish(MemBlk baked) {
  return g_zenv.dialogue_flags == 0 && baked.ptr != NULL && baked.ptr == kDialogue(kEnglish).ptr;
}

void SecondText_Serve(MemBlk *text) {
  uint16 message = dialogue_message_index;
  if (!Handheld(kHandheld_SecondCartridgeText) || message >= kSharedMessages) return;
  MemBlk baked = SessionDialogue_Baked();
  if (!IsOriginalEnglish(baked)) return;
  MemBlk original = FindIndexInMemblk(FindIndexInMemblk(baked, kLines), message);
  if (original.size != text->size || memcmp(original.ptr, text->ptr, text->size) != 0) return;
  MemBlk found = FindIndexInMemblk(GbaAlttpAsset(kGbaAssetTextPortUs), message);
  if (found.ptr != NULL && found.size != 0) *text = found;
}
