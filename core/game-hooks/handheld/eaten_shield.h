/* @layer core-game-hooks @kind native */
// The Mirror Shield a Like Like kept, and the shield shop that sells it back
// (kHandheld_MirrorShieldShop, gba_shield_shop.c).
#ifndef EATEN_SHIELD_H
#define EATEN_SHIELD_H

#include "src/types.h"

/** True while the shop sells an eaten Mirror Shield: with the option, and always with the palace. */
bool EatenShield_ShopOpen(void);

/** True while a Like Like has the player's Mirror Shield. */
bool EatenShield_IsGone(void);
void EatenShield_SetGone(bool gone);

#endif  // EATEN_SHIELD_H
