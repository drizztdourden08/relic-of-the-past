/* @layer core-game-hooks @kind native */
#include "gba_alttp_internal.h"
#include "handheld/riddle_file.h"

#include "save_bytes.h"
#include "src/variables.h"

enum { kPartBits = 0xf };

void GbaAlttp_FillMenuState(uint8 *out) {
  bool present = GbaAlttp_IsAvailable() && GbaAlttp_IsExtraDungeonEnabled();
  out[0] = GbaAlttp_IsBakedRoomActive();
  out[1] = present ? g_ram[SRM_FOUR_SWORD_PARTS] & kPartBits : 0;
  out[2] = (uint8)RiddleFile_Basket();
}
