/* @layer core-game-hooks @kind native */
// More fairies under bushes. By description: the tables and the pick of the handheld (0x080c2534) are
// the original ones. A bush of the kind "anything" gives a Rupee, a fairy, a heart or nothing; here the
// nothing is a fairy too.
#include "handheld.h"
#include "world.h"

enum {
  kFind_Fairy = 20,
  kFind_Nothing = 22,
};

uint8 GameHook_RandomFind(uint8 kind) {
  return Handheld(kHandheld_MoreFairies) != 0 && kind == kFind_Nothing ? kFind_Fairy : kind;
}
