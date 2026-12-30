/* @layer core-game-hooks @kind native */
// A seed with an open start: the new file begins after the rescue (the shared gate of the seed's tables).
//
// Only the bytes the rescue itself leaves behind are written, once, when the file is made: the story
// stage, the man gone from the house, the princess safe, the gate of the castle, the map's first mark
// and the starting point. The man in the passage still waits there with his item, because his own bit
// stays clear.
#include "game_hooks_internal.h"
#include "minigames/seed_tables.h"
#include "open_start.h"

enum {
  kBlockFrom = 0x340,
  kStageAfterRescue = 2,
  kFlagsAfterRescue = 0x14,  // 0x10 he has left the house, 0x04 she is in the Sanctuary
  kStage = 0x3c5 - kBlockFrom,
  kFlags = 0x3c6 - kBlockFrom,
  kMapMark = 0x3c7 - kBlockFrom,
  kStartPoint = 0x3c8 - kBlockFrom,
  kCastleArea = 0x280 + 0x1b - kBlockFrom,
  kGateOpen = 0x20,
};

static bool g_open_start;

EMSCRIPTEN_KEEPALIVE
void WasmSetOpenStart(int on) {
  g_open_start = on != 0;
}

static bool OpenStart(void) {
  return g_open_start && (enhanced_features4 & kSeedTables_Gate);
}

void OpenStart_NewFile(uint8 *block) {
  if (!OpenStart()) return;
  block[kStage] = kStageAfterRescue;
  block[kFlags] = kFlagsAfterRescue;
  block[kMapMark] = 1;
  block[kStartPoint] = 1;
  block[kCastleArea] |= kGateOpen;
  printf("[Randomizer] New file begins after the rescue\n");
}

bool GameHook_MantleMoves(bool with_her) {
  if (with_her) return true;
  return (enhanced_features3 & kFeatures3_ItemOverrides) && sram_progress_indicator >= kStageAfterRescue;
}

uint8 GameHook_StartAtMantle(uint8 vendored) {
  return follower_indicator == 1 ? vendored : which_starting_point;
}

uint8 GameHook_StageAfterPassage(uint8 vendored) {
  return OpenStart() && sram_progress_indicator > vendored ? sram_progress_indicator : vendored;
}

uint8 GameHook_StartAfterPassage(uint8 vendored) {
  return OpenStart() && sram_progress_indicator >= kStageAfterRescue ? which_starting_point : vendored;
}
