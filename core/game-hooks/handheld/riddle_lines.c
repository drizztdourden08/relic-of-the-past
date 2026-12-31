/* @layer core-game-hooks @kind native */
#include "riddle_lines.h"

#include "game_hooks_internal.h"
#include "gba_alttp_internal.h"

enum {
  kLineBase = kReceiptMsgBase + 37,  // behind the hosts of the grove (grove/grove_talk.c)
  kFirstEntry = 424,
  kEntries = 31,
};

// A language without a text of its own holds an empty entry.
static bool IsWritten(int msg) {
  MemBlk dialogue = FindIndexInMemblk(g_zenv.dialogue_blk, 1);
  return FindIndexInMemblk(dialogue, (size_t)msg).size != 0;
}

uint16 RiddleLine_OfCartridge(uint16 entry) {
  int line = entry - kFirstEntry;
  if (line >= 0 && line < kEntries && IsWritten(kLineBase + line))
    return (uint16)(kLineBase + line);
  return GbaAlttpCartridgeLine(entry);
}

uint16 RiddleLine_Own(int line) {
  return (uint16)(kLineBase + kEntries + line);
}
