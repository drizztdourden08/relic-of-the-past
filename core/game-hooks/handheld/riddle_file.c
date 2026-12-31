/* @layer core-game-hooks @kind native */
#include "riddle_file.h"

#include "gba_alttp_internal.h"
#include "save_bytes.h"
#include "src/variables.h"

enum { kRiddleBits = 0xf,
       kBasketBits = 0xf };

int RiddleFile_Current(void) {
  return GbaAlttpQuestOn() ? g_ram[SRM_RIDDLES] & kRiddleBits : 0;
}

void RiddleFile_SetCurrent(int riddle) {
  if (GbaAlttpQuestOn())
    g_ram[SRM_RIDDLES] = (uint8)((g_ram[SRM_RIDDLES] & ~kRiddleBits) | (riddle & kRiddleBits));
}

int RiddleFile_Basket(void) {
  return GbaAlttpQuestOn() ? g_ram[SRM_RIDDLE_BASKET] & kBasketBits : kBasket_None;
}

void RiddleFile_SetBasket(int content) {
  if (GbaAlttpQuestOn())
    g_ram[SRM_RIDDLE_BASKET] = (uint8)((g_ram[SRM_RIDDLE_BASKET] & ~kBasketBits) | (content & kBasketBits));
}
