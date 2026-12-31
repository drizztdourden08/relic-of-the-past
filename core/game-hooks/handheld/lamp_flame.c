/* @layer core-game-hooks @kind native */
// The flame of the Lamp hurts. The handheld lends the flame the type of the shot of the Cane of Somaria
// while it looks for an enemy (ROM 0x08116f4c), so it hits as hard as that shot does.
#include "enemy_reach.h"
#include "handheld.h"

#include "src/ancilla.h"
#include "src/variables.h"

enum { kAncilla_SomariaShot = 1 };

void GameHook_LampFlameBurns(int k) {
  if (!Handheld(kHandheld_LampHurts))
    return;
  uint8 flame = ancilla_type[k];
  ancilla_type[k] = kAncilla_SomariaShot;
  Ancilla_CheckBasicSpriteCollision(k);
  ancilla_type[k] = flame;
}
