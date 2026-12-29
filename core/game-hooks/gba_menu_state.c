/* @layer core-game-hooks @kind native */
#include "gba_alttp_internal.h"

#include "save_bytes.h"
#include "src/variables.h"

enum { kPartBits = 0xf };

void GbaAlttp_FillMenuState(uint8 *out) {
  bool present = GbaAlttpQuestOn();
  out[0] = present && GbaAlttp_IsBakedRoomActive();
  out[1] = present ? g_ram[SRM_FOUR_SWORD_PARTS] & kPartBits : 0;
  out[2] = present ? (uint8)GbaAlttp_PalaceFileField(kGbaPalaceFieldBasket) : 0;
}
