/* @layer core-game-hooks @kind native */
#include "game_hooks_internal.h"
#include "dev_teleport.h"
#include "src/sprite.h"

enum { kWeapons = 16,
       kSwords = 4,
       kDamageCap = 0xf0 };

extern const uint8 kEnemyDamages[128];

EMSCRIPTEN_KEEPALIVE
int WasmDevHitDamage(int slot, int weapon) {
  static const uint8 kSwordWeapon[kSwords] = {1, 2, 3, 4};
  if (!DevTeleport_Gate() || slot < 0 || slot > 15 || weapon >= kWeapons) return 0;
  if (weapon < 0) {
    if (link_sword_type < 1 || link_sword_type > kSwords) return 0;
    weapon = kSwordWeapon[link_sword_type - 1];
  }
  int damage = kEnemyDamages[weapon * 8 | enemy_damage_data[sprite_type[slot] * 16 | weapon]];
  if (damage >= kDamageCap) return 0;
  return clampi(damage * GameHook_GetDamageMultiplier(), 0, 248);
}
