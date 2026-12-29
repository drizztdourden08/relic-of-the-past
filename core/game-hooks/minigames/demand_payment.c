/* @layer core-game-hooks @kind native */
// Paying what a demand names. The counted currencies are the shelf's own (shop_payment.c); a bottle
// demand counts bottles of the content it names, which no shelf does; an item is a possession read.
#include "game_hooks_internal.h"
#include "pond_toss.h"
#include "shop_payment.h"
#include "demand_payment.h"

bool DemandCanPay(const PondDemand *demand) {
  if (demand->kind == kPondDemand_Item) return PondItemHeld(demand->native_id);
  if (demand->kind == kPondDemand_Bottle) return ShopBottlesHeld(demand->native_id) >= PondDemandBottles(demand);
  return ShopCanPay((uint8)(demand->kind - 1), demand->amount);
}

void DemandTake(const PondDemand *demand) {
  if (demand->kind == kPondDemand_Bottle) ShopTakeBottles(demand->native_id, PondDemandBottles(demand));
  else if (demand->kind != kPondDemand_Item && demand->kind != kPondDemand_None)
    ShopTakePayment((uint8)(demand->kind - 1), demand->amount);
}
