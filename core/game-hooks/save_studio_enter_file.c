/* @layer core-game-hooks @kind native */
// Enters one battery file in play without the file select screen: the confirm on a file
// there does the same three writes (select_file.c). Save Studio's manual save builder
// calls it in a headless core of its own, after it loaded the edited battery image, and
// then lets frames run until the file is in normal play. Gated on the requested
// developer-tools bit, like the developer teleport, so nothing here runs in a game the
// player started.
#include "game_hooks_internal.h"
#include "src/select_file.h"

enum {
  kEnterFile_Ok = 0,
  kEnterFile_GateClosed = -1,  // developer tools are not requested
  kEnterFile_BadSlot = -2,     // the slot is not 0, 1 or 2
  kEnterFile_Empty = -3,       // the slot holds no valid file
};

enum { kFileSlots = 3,
       kFileBytes = 0x500,
       kFileMarkerOffset = 0x3e5,
       kFileMarker = 0x55aa };

EMSCRIPTEN_KEEPALIVE
int WasmSaveStudioEnterFile(int slot) {
  if (!(g_wanted_gate_words[0] & kFeatures0_DeveloperTools)) return kEnterFile_GateClosed;
  if (slot < 0 || slot >= kFileSlots) return kEnterFile_BadSlot;
  Intro_ValidateSram();
  if (WORD(g_zenv.sram[slot * kFileBytes + kFileMarkerOffset]) != kFileMarker) return kEnterFile_Empty;
  srm_var1 = slot * 2 + 2;
  WORD(g_ram[0]) = slot * kFileBytes;
  CopySaveToWRAM();
  return kEnterFile_Ok;
}
