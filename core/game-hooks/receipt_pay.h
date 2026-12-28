/* @layer core-game-hooks @kind native */
#ifndef GAME_HOOKS_RECEIPT_PAY_H
#define GAME_HOOKS_RECEIPT_PAY_H

#include "src/types.h"

typedef struct {
  int rupees, bombs, arrows;
} ReceiptPay;

ReceiptPay GameHook_ReceiptPayOf(int item);
void GameHook_OweScriptedPay(void);
void GameHook_SettleScriptedPay(uint8 item, uint8 method);

#endif  // GAME_HOOKS_RECEIPT_PAY_H
