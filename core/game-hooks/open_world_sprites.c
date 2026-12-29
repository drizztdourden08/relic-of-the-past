/* @layer core-game-hooks @kind native */
// Who stays away from an open world (kOpenWorld_NoEnemies, kOpenWorld_NoBarriers).
//
// Every sprite passes Sprite_ExecuteSingle on each frame it is in play, whatever put it there: the list
// of the room or area, a spawner, a bush, or another sprite. So one look at its type at that point is
// enough, and a sprite that stays away is gone before it draws, moves or touches anything. The
// overlords have no sprite. They are the spawners behind the hands, the falling floors, the cannon
// balls and the rest, and all of them make enemies or traps.
//
// People, animals, signs, switches, portals, items and everything an item makes stay.
#include "game_hooks_internal.h"

enum {
  kShelfThroneRoom = 0xee,
  kShelfSanctuary = 0x73,
  kShelfSanctuaryPart = 2,
  kTowerBarrier = 0x40,
  kWoodcutters = 0x2c,
  kTowerScene = 0xc1,
};

static const bool kIsEnemy[256] = {
  [0x00 ... 0x02] = true,  // birds of prey and the loose skull
  [0x08 ... 0x0a] = true,
  [0x0c ... 0x13] = true,
  [0x15] = true,
  [0x17 ... 0x19] = true,
  [0x1b] = true,           // an arrow of an enemy
  [0x20] = true,
  [0x22 ... 0x24] = true,
  [0x26 ... 0x27] = true,
  [0x3e ... 0x3f] = true,
  [0x41 ... 0x51] = true,  // soldiers to the statue that wakes
  [0x53 ... 0x56] = true,
  [0x58] = true,
  [0x5b ... 0x61] = true,  // sparks, rollers and the eye that shoots
  [0x63 ... 0x64] = true,
  [0x66 ... 0x6b] = true,
  [0x6d ... 0x71] = true,
  [0x77] = true,
  [0x79 ... 0x9d] = true,  // bees to the fish of the swamp
  [0xa1 ... 0xaa] = true,  // the animals of the grove, 0x9e to 0xa0, stay
  [0xbd ... 0xbf] = true,
  [0xc2 ... 0xc7] = true,
  [0xc9 ... 0xd1] = true,
  [0xd3 ... 0xd4] = true,
  [0xd6 ... 0xd7] = true,
};

static bool IsBarrier(int k) {
  uint8 type = sprite_type[k];
  if (type == kShelfSanctuary)
    return sprite_E[k] == kShelfSanctuaryPart;
  return type == kShelfThroneRoom || type == kTowerBarrier || type == kWoodcutters || type == kTowerScene;
}

void GameHook_SpriteStaysOut(int k) {
  if (sprite_state[k] == 0)
    return;
  if (OpenWorld_On(kOpenWorld_NoEnemies) && kIsEnemy[sprite_type[k]])
    sprite_state[k] = 0;
  if (OpenWorld_On(kOpenWorld_NoBarriers) && IsBarrier(k))
    sprite_state[k] = 0;
}

bool GameHook_OverlordsStayOut(void) {
  return OpenWorld_On(kOpenWorld_NoEnemies);
}
