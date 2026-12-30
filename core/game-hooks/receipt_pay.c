/* @layer core-game-hooks @kind native */
#include "game_hooks_internal.h"
#include "session_marks.h"

#define SCRIPTED_METHOD 2

static SESSION_MARK bool g_pay_owed;

ReceiptPay GameHook_ReceiptPayOf(int item) {
  switch (item) {
    case 0x34: return (ReceiptPay){.rupees = 1};
    case 0x35: return (ReceiptPay){.rupees = 5};
    case 0x36:
    case 0x47: return (ReceiptPay){.rupees = 20};
    case 0x41: return (ReceiptPay){.rupees = 50};
    case 0x40: return (ReceiptPay){.rupees = 100};
    case 0x46: return (ReceiptPay){.rupees = 300};
    case 0x27: return (ReceiptPay){.bombs = 1};
    case 0x28: return (ReceiptPay){.bombs = 3};
    case 0x31: return (ReceiptPay){.bombs = 10};
    case 0x43: return (ReceiptPay){.arrows = 1};
    case 0x44: return (ReceiptPay){.arrows = 10};
    default: return (ReceiptPay){0};
  }
}

void GameHook_OweScriptedPay(void) {
  g_pay_owed = true;
}

void GameHook_SettleScriptedPay(uint8 item, uint8 method) {
  bool owed = g_pay_owed && method == SCRIPTED_METHOD;
  g_pay_owed = false;
  if (!owed) return;
  ReceiptPay pay = GameHook_ReceiptPayOf(item);
  if (pay.rupees) link_rupees_goal += GameHook_ReceiptPayout(item, pay.rupees);
  if (pay.bombs) link_bomb_filler = (uint8)clampi(link_bomb_filler + GameHook_ReceiptPayout(item, pay.bombs), 0, 99);
  if (pay.rupees || pay.bombs) printf("[Randomizer] Scripted receipt paid: item 0x%02x\n", item);
}
