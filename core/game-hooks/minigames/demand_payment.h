/* @layer core-game-hooks @kind native */
// Paying what a demand names (demand_payment.c), shared by the ponds and the minigames.
#ifndef MINIGAMES_DEMAND_PAYMENT_H
#define MINIGAMES_DEMAND_PAYMENT_H

#include "pond_demands.h"

// True when the player can pay it right now. Pure.
bool DemandCanPay(const PondDemand *demand);
// Takes it, after DemandCanPay said yes. An item is only shown, so nothing is taken for one.
void DemandTake(const PondDemand *demand);

#endif  // MINIGAMES_DEMAND_PAYMENT_H
