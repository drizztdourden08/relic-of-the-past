/* @layer core-game-hooks @kind native */
// The gear a file may begin with (start_items.c), each written the way its own receipt leaves it.
//
// Only gear with a single form is here. A sword, a glove or a bow has tiers and shares its place, so
// those stay finds.
#include "game_hooks_internal.h"
#include "start_items.h"

enum {
  kAbility_Swim = 0x02,
  kAbility_Dash = 0x04,
};

typedef struct StartGear {
  uint8 item;      // the native receive id
  uint16 address;  // its byte in the inventory
  uint8 value;
  uint8 ability;   // the bit of link_ability_flags that belongs to it
} StartGear;

static const StartGear kStartGear[] = {
  {0x07, 0xF345, 1, 0},
  {0x08, 0xF346, 1, 0},
  {0x09, 0xF34B, 1, 0},
  {0x0A, 0xF342, 1, 0},
  {0x0F, 0xF347, 1, 0},
  {0x10, 0xF348, 1, 0},
  {0x11, 0xF349, 1, 0},
  {0x12, 0xF34A, 1, 0},
  {0x15, 0xF350, 1, 0},
  {0x18, 0xF351, 1, 0},
  {0x19, 0xF352, 1, 0},
  {0x1A, 0xF353, 2, 0},
  {0x1D, 0xF34E, 1, 0},
  {0x1F, 0xF357, 1, 0},
  {0x21, 0xF34D, 1, 0},
  {0x1E, 0xF356, 1, kAbility_Swim},
  {0x4B, 0xF355, 1, kAbility_Dash},
};

static const StartGear *Find(uint8 item) {
  for (int i = 0; i < (int)countof(kStartGear); i++)
    if (kStartGear[i].item == item) return &kStartGear[i];
  return NULL;
}

bool StartGear_Holds(uint8 item) {
  return Find(item) != NULL;
}

bool StartGear_Give(uint8 item) {
  const StartGear *gear = Find(item);
  if (gear == NULL) return false;
  g_ram[gear->address] = gear->value;
  link_ability_flags |= gear->ability;
  Hud_RefreshIcon();
  return true;
}
