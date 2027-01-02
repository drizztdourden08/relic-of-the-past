/* @layer core-game-hooks @kind native */
/**
 * The person who gives the riddle quest.
 *
 * The cartridge adds him to one room of the base game. The import files his spawn record
 * under the engine type the gatekeeper also borrows, in a sprite list that replaces the
 * room's own while the riddles are on; without them the room loads its original list and
 * none of this runs. His property bytes, messages, drawn parts and the tiles those parts use
 * come from the cartridge (gba_lumberjack_record.c).
 *
 * He hands over a basket and asks ten riddles in turn. The answer to each is a creature or a
 * thing caught with the net and carried back in the basket. The last answer is rewarded with
 * a sword technique, or with Rupees for a player who left that out (riddle_rewards.c).
 *
 * Whether he offers the quest is this port's own rule where the cartridge's cannot be asked.
 * The cartridge offers it to a player who has the net and has also played its other game, of
 * which the port holds no record. Here the net alone opens it.
 */
#include "gba_lumberjack_internal.h"
#include "handheld/riddle_file.h"
#include "handheld/riddle_lines.h"
#include "handheld/riddle_rewards.h"

#include "src/misc.h"
#include "src/sprite.h"
#include "src/sprite_main.h"
#include "src/variables.h"

enum {
  kTalkedBit = 0x100,
};

/* The cartridge's own twelve states, then one of the port's: the technique's text is shown
   from here because the base game's hold-up shows none in this room. */
enum {
  kStateClosed,
  kStateOffer,
  kStateAnswer,
  kStateGiveBasket,
  kStateExplain,
  kStateAskRiddle,
  kStateWaiting,
  kStateWrong,
  kStateLastRight,
  kStateRight,
  kStateTeach,
  kStateDone,
  kStateLearned,
};

static int StartState(void) {
  int riddle = RiddleFile_Current();
  int basket = RiddleFile_Basket();
  if (riddle > kRiddle_Count)
    return kStateDone;
  if (link_item_bug_net == 0)
    return kStateClosed;
  if (riddle == 0)
    return kStateOffer;
  if (basket <= kBasket_Empty)
    return kStateWaiting;
  if (basket - kBasket_FirstCatch != riddle - 1)
    return kStateWrong;
  return riddle == kRiddle_Count ? kStateLastRight : kStateRight;
}

static bool Asked(int k, uint16 text) {
  return (Sprite_ShowSolicitedMessage(k, text) & kTalkedBit) != 0;
}

static void Answer(int k, const uint8 *record) {
  if (choice_in_multiselect_box != 0) {
    Sprite_ShowMessageUnconditional(GbaLumberjack_Text(record, kLumberjackText_Declined));
    sprite_ai_state[k] = kStateOffer;
    return;
  }
  Sprite_ShowMessageUnconditional(GbaLumberjack_Text(record, kLumberjackText_Accepted));
  sprite_ai_state[k] = kStateGiveBasket;
  flag_is_link_immobilized++;
}

static void GiveBasket(int k, const uint8 *record) {
  MemBlk picture = GbaLumberjack_BasketPicture();
  if (!GbaAlttpHoldUpPicture(record[kLumberjack_BasketCarrierByte], picture))
    return;
  RiddleFile_SetCurrent(1);
  RiddleFile_SetBasket(kBasket_Empty);
  flag_is_link_immobilized = 0;
  sprite_ai_state[k] = kStateExplain;
}

static void JudgeRight(int k, const uint8 *record) {
  bool carving = GbaLumberjack_IsCarvingRiddle(record, RiddleFile_Current());
  if (!Asked(k, GbaLumberjack_Text(record, carving ? kLumberjackText_Carving : kLumberjackText_Right)))
    return;
  RiddleReward_Solved();
  sprite_ai_state[k] = kStateAskRiddle;
}

static void JudgeLastRight(int k, const uint8 *record) {
  bool teaches = RiddleReward_IsTechnique();
  if (!Asked(k, teaches ? GbaLumberjack_Text(record, kLumberjackText_LastRight) : RiddleLine_Own(RiddleReward_LastLine())))
    return;
  RiddleReward_Solved();
  RiddleReward_Last();
  sprite_ai_state[k] = teaches ? kStateTeach : kStateDone;
}

static void Teach(int k, const uint8 *record) {
  if (!GbaAlttpHoldUpSword(record[kLumberjack_TechniqueCarrierByte], record + kLumberjack_TechniqueGraphics))
    return;
  flag_is_link_immobilized = 0;
  sprite_ai_state[k] = kStateLearned;
}

// Runs while the hold-up still stops everything else, at the frame the base game shows an
// item's text.
static void ShowLearned(int k, const uint8 *record) {
  if (submodule_index != 0 || !GbaAlttpHeldAtMessagePoint(record[kLumberjack_TechniqueCarrierByte]))
    return;
  sprite_ai_state[k] = kStateDone;
  dialogue_message_index = GbaLumberjack_Text(record, kLumberjackText_Learned);
  Main_ShowTextMessage();
}

static uint16 DoneText(const uint8 *record) {
  return RiddleReward_IsTechnique() ? GbaLumberjack_Text(record, kLumberjackText_Done) : RiddleLine_Own(kRiddleLine_NoMoreRiddles);
}

static void Act(int k, const uint8 *record) {
  int riddle = RiddleFile_Current();
  switch (sprite_ai_state[k]) {
    case kStateClosed: Sprite_ShowSolicitedMessage(k, GbaLumberjack_Text(record, kLumberjackText_Closed)); break;
    case kStateOffer:
      if (Asked(k, GbaLumberjack_Text(record, kLumberjackText_Offer)))
        sprite_ai_state[k] = kStateAnswer;
      break;
    case kStateAnswer: Answer(k, record); break;
    case kStateGiveBasket: GiveBasket(k, record); break;
    case kStateExplain:
      Sprite_ShowMessageUnconditional(GbaLumberjack_Text(record, kLumberjackText_Explain));
      sprite_ai_state[k] = kStateAskRiddle;
      break;
    case kStateAskRiddle:
      Sprite_ShowMessageUnconditional(GbaLumberjack_RiddleText(riddle));
      sprite_ai_state[k] = kStateWaiting;
      break;
    case kStateWaiting: Sprite_ShowSolicitedMessage(k, GbaLumberjack_RiddleText(riddle)); break;
    case kStateWrong:
      if (Asked(k, GbaLumberjack_Text(record, kLumberjackText_Wrong))) {
        RiddleFile_SetBasket(kBasket_Empty);
        sprite_ai_state[k] = kStateWaiting;
      }
      break;
    case kStateLastRight: JudgeLastRight(k, record); break;
    case kStateRight: JudgeRight(k, record); break;
    case kStateTeach: Teach(k, record); break;
    case kStateDone: Sprite_ShowSolicitedMessage(k, DoneText(record)); break;
  }
}

bool GbaAlttpLumberjackPrep(int k) {
  const uint8 *record = GbaLumberjack_Here();
  if (record == NULL)
    return false;
  GbaAlttpPersonPrep(k, record + kLumberjack_PropertyBytes, record[kLumberjack_NudgeByte]);
  GbaLumberjack_LoadTiles();
  sprite_ai_state[k] = StartState();
  return true;
}

bool GbaAlttpLumberjackMain(int k) {
  const uint8 *record = GbaLumberjack_Here();
  if (record == NULL)
    return false;
  GbaLumberjack_LoadTiles();
  GbaAlttpPersonDraw(k, record + kLumberjack_PartBytes, record[kLumberjack_PartCountByte]);
  GbaAlttpKeepHeldPicture(record[kLumberjack_BasketCarrierByte], GbaLumberjack_BasketPicture());
  if (sprite_ai_state[k] == kStateLearned)
    ShowLearned(k, record);
  if (Sprite_ReturnIfInactive(k))
    return true;
  Sprite_BehaveAsBarrier(k);
  Act(k, record);
  return true;
}
