/* @layer core-game-hooks @kind native */
/**
 * Catching a riddle's answer with the net.
 *
 * While the riddle quest runs, a creature or thing a riddle names can be swung at with the
 * net. The game then asks whether it goes into the basket. With yes it is taken away and the
 * basket holds it; with no it is let go and cannot be caught again for a moment. The types,
 * their prompts and that moment's length come from the cartridge.
 *
 * A caught sprite waits for the answer in a state of its own, one past the base game's last.
 * The base game has no routine for that state, so this file answers for it before the
 * sprite's routines are chosen.
 */
#include "gba_alttp_internal.h"
#include "session_marks.h"

#include "src/sprite.h"
#include "src/variables.h"

enum {
  kStateActive = 9,
  kStateCaught = 12,
  kSpriteSlots = 16,
  kNetSwing = 0x10,
  kCatchTypesEntry = 1,
  kPromptsEntry = 2,
  kBasketFirstCatch = 2,
};

// Frames left before a sprite that was let go can be caught again. Not part of a save state:
// it lasts under a second.
static SESSION_MARK uint8 cooldown[kSpriteSlots];

static int CatchIndex(uint8 type) {
  MemBlk types = FindIndexInMemblk(GbaAlttpAsset(kGbaAssetRiddleQuest), kCatchTypesEntry);
  for (size_t i = 0; i < types.size; i++) {
    if (types.ptr[i] == type)
      return (int)i;
  }
  return -1;
}

static uint16 Prompt(int index) {
  MemBlk prompts = FindIndexInMemblk(GbaAlttpAsset(kGbaAssetRiddleQuest), kPromptsEntry);
  if ((size_t)index * 2 + 1 >= prompts.size)
    return 0;
  return GbaAlttpCartridgeLine((uint16)(prompts.ptr[index * 2] | prompts.ptr[index * 2 + 1] << 8));
}

static bool Paused(void) {
  return (submodule_index | flag_unk1) != 0;
}

static bool Decide(int k) {
  if (Paused())
    return true;
  int index = CatchIndex(sprite_type[k]);
  if (choice_in_multiselect_box != 0 || index < 0) {
    cooldown[k] = (uint8)GbaAlttpRiddleCatchCooldown();
    sprite_state[k] = kStateActive;
    return true;
  }
  GbaAlttp_SetPalaceFileField(kGbaPalaceFieldBasket, index + kBasketFirstCatch);
  sprite_state[k] = 0;
  return true;
}

static bool QuestRuns(void) {
  return GbaAlttp_PalaceFileField(kGbaPalaceFieldRiddle) != 0 && !GbaAlttp_PalaceFileFlag(kGbaPalaceFlagTechnique);
}

static bool Swung(int k) {
  return (link_position_mode & kNetSwing) != 0 && !Sprite_ReturnIfInactive(k) && (Sprite_CheckDamageFromLink(k) & kCheckDamageFromPlayer_Ne) != 0;
}

bool GbaAlttp_RiddleCatch(int k) {
  if (sprite_state[k] == kStateCaught) {
    if (GbaAlttpQuestOn())
      return Decide(k);
    sprite_state[k] = kStateActive;
    return false;
  }
  if (sprite_state[k] != kStateActive || !GbaAlttpQuestOn())
    return false;
  if (cooldown[k] != 0) {
    if (!Paused())
      cooldown[k]--;
    return false;
  }
  int index = QuestRuns() ? CatchIndex(sprite_type[k]) : -1;
  if (index < 0 || !Swung(k))
    return false;
  Sprite_ShowMessageUnconditional(Prompt(index));
  sprite_state[k] = kStateCaught;
  return true;
}
