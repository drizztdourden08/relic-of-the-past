/* @layer core-game-hooks @kind native */
// The one table of what an item breaks or cuts beyond the original game. The handheld version has the
// same shape: one routine for the tile under an item (0x080a0534), asked by the sword, the arrow, the
// shot of the Fire Rod and the boomerang.
//
// An item asks ItemReach_Of and never reads an option of its own. A new rule is a row here.
#include "handheld.h"

#include "gba_alttp_internal.h"
#include "src/variables.h"

enum { kGoldenSword = 4,
       kSwordAway = 0xff };

typedef enum ReachWhen {
  kWhen_On,             // the option is not 0
  kWhen_SwordTicked,    // the option has the bit of the sword in hand
  kWhen_GoldenOrAlways, // 1 asks for the Golden Sword, 2 for nothing
  kWhen_Second,         // the option stands on its second choice
} ReachWhen;

typedef struct ReachRule {
  uint8 tool, thing, slot, when;
} ReachRule;

static const ReachRule kRules[] = {
  {kTool_Sword, kReach_Pot, kHandheld_BreakPotsWithSword, kWhen_SwordTicked},
  {kTool_Sword, kReach_Sign, kHandheld_SwordCutsSigns, kWhen_SwordTicked},
  {kTool_Arrow, kReach_Pot, kHandheld_ArrowsBreakPots, kWhen_On},
  {kTool_FireRod, kReach_Pot, kHandheld_FireRodBreaksPots, kWhen_GoldenOrAlways},
  {kTool_FireRod, kReach_Grass | kReach_Bush, kHandheld_FireRodBurnsBushes, kWhen_On},
  {kTool_BlueBoomerang, kReach_Sign, kHandheld_BoomerangCutsSigns, kWhen_Second},
  {kTool_RedBoomerang, kReach_Sign, kHandheld_BoomerangCutsSigns, kWhen_On},
  {kTool_RedBoomerang, kReach_Pot, kHandheld_RedBoomerangBreaksPots, kWhen_GoldenOrAlways},
  {kTool_RedBoomerang, kReach_Grass | kReach_Bush, kHandheld_RedBoomerangCuts, kWhen_On},
  {kTool_Powder, kReach_Pot, kHandheld_PowderBreaksPots, kWhen_GoldenOrAlways},
  {kTool_Hammer, kReach_Bush, kHandheld_HammerCutsBushes, kWhen_On},
  {kTool_Hammer, kReach_LightRock, kHandheld_HammerBreaksRocks, kWhen_On},
};

static int SwordLevel(void) {
  return link_sword_type == kSwordAway ? 0 : link_sword_type;
}

static bool Applies(const ReachRule *rule) {
  uint8 value = Handheld(rule->slot);
  int sword = SwordLevel();
  switch (rule->when) {
    case kWhen_SwordTicked: return sword != 0 && (value & 1 << (sword - 1)) != 0;
    case kWhen_GoldenOrAlways: return value == 2 || (value == 1 && sword == kGoldenSword);
    case kWhen_Second: return value == 2;
    default: return value != 0;
  }
}

// The rooms of the Palace of the Four Sword keep the rules of their cartridge whatever is ticked.
static uint8 PalaceReach(ReachTool tool) {
  if (!GbaAlttp_IsBakedRoomActive()) return 0;
  if (tool == kTool_Arrow) return kReach_Pot;
  bool is_swung = tool == kTool_Sword || tool == kTool_FireRod || tool == kTool_RedBoomerang;
  return is_swung && link_sword_type == kGoldenSword && link_position_mode == 0 ? kReach_Pot : 0;
}

uint8 ItemReach_Of(ReachTool tool) {
  uint8 things = PalaceReach(tool);
  for (size_t i = 0; i < sizeof(kRules) / sizeof(kRules[0]); i++) {
    if (kRules[i].tool == tool && Applies(&kRules[i]))
      things |= kRules[i].thing;
  }
  return things;
}
