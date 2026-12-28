/* @layer core-game-hooks @kind native */
/**
 * The person who gives the riddle quest.
 *
 * The cartridge adds him to one room of the base game. The import files his spawn record
 * under the engine type the gatekeeper also borrows, in a sprite list that replaces the
 * room's own while the extra dungeon is on; without it the room loads its original list and
 * none of this runs. His property bytes, messages, drawn parts and the tiles those parts use
 * come from the cartridge.
 *
 * He hands over a basket and asks ten riddles in turn. The answer to each is a creature or a
 * thing caught with the net and carried back in the basket. The last answer is rewarded with
 * a sword technique.
 *
 * Whether he offers the quest is this port's own rule where the cartridge's cannot be asked.
 * The cartridge offers it to a player who has the net and has also played its other game, of
 * which the port holds no record. Here the net alone opens it.
 */
#include "gba_alttp_internal.h"

#include <string.h>

#include "src/misc.h"
#include "src/sprite.h"
#include "src/sprite_main.h"
#include "src/variables.h"

enum {
  kPropertyBytes = 1,
  kNudgeByte = 9,
  kPartCountByte = 10,
  kCooldownByte = 11,
  kBasketCarrierByte = 12,
  kTechniqueCarrierByte = 13,
  kRoomWord = 14,
  kCarvingRiddles = 16,
  kCarvingCount = 3,
  kTechniqueGraphics = 19,
  kTextWords = 24,
  kPartBytes = 46,
  kPartSize = 5,
  kRecordEntry = 0,
  kTilesEntry = 1,
  kBasketEntry = 2,
  kTileBytes = 32,
  kTileRecord = 1 + kTileBytes,
  /* The second page of sprite tiles in video memory, addressed in words. */
  kSpritePageVram = 0x5000,
  kTileWords = 16,
  kTalkedBit = 0x100,
  kRiddleCount = 10,
  kRiddleTextsEntry = 0,
  kBasketEmpty = 1,
  kBasketFirstCatch = 2,
};

enum {
  kTextClosed,
  kTextOffer,
  kTextDeclined,
  kTextAccepted,
  kTextExplain,
  kTextRight,
  kTextCarving,
  kTextLastRight,
  kTextDone,
  kTextWrong,
  kTextLearned,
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

static uint16 WordAt(const uint8 *at) {
  return (uint16)(at[0] | at[1] << 8);
}

static const uint8 *Record(void) {
  if (!GbaAlttpQuestOn())
    return NULL;
  MemBlk record = FindIndexInMemblk(GbaAlttpAsset(kGbaAssetLumberjack), kRecordEntry);
  if (record.size < kPartBytes || record.size < (size_t)kPartBytes + record.ptr[kPartCountByte] * kPartSize)
    return NULL;
  return record.ptr;
}

static const uint8 *LumberjackHere(void) {
  const uint8 *record = Record();
  if (record == NULL || !player_is_indoors || dungeon_room_index != WordAt(record + kRoomWord))
    return NULL;
  return record;
}

int GbaAlttpRiddleCatchCooldown(void) {
  const uint8 *record = Record();
  return record != NULL ? record[kCooldownByte] : 0;
}

static uint16 TextOf(const uint8 *record, int which) {
  return GbaAlttpCartridgeLine(WordAt(record + kTextWords + which * 2));
}

static uint16 RiddleText(int riddle) {
  MemBlk texts = FindIndexInMemblk(GbaAlttpAsset(kGbaAssetRiddleQuest), kRiddleTextsEntry);
  if (riddle < 1 || (size_t)riddle * 2 > texts.size)
    return 0;
  return GbaAlttpCartridgeLine(WordAt(texts.ptr + (riddle - 1) * 2));
}

// His parts use tiles the room's own sprite sheets hold other art for. They are written
// again whenever a sheet load has put the room's art back.
static void LoadTiles(void) {
  MemBlk tiles = FindIndexInMemblk(GbaAlttpAsset(kGbaAssetLumberjack), kTilesEntry);
  for (size_t at = 0; at + kTileRecord <= tiles.size; at += kTileRecord) {
    uint16 *slot = &g_zenv.vram[kSpritePageVram + tiles.ptr[at] * kTileWords];
    if (memcmp(slot, tiles.ptr + at + 1, kTileBytes) != 0)
      memcpy(slot, tiles.ptr + at + 1, kTileBytes);
  }
}

static bool IsCarvingRiddle(const uint8 *record, int riddle) {
  for (int i = 0; i < kCarvingCount; i++) {
    if (record[kCarvingRiddles + i] == riddle)
      return true;
  }
  return false;
}

static int StartState(void) {
  int riddle = GbaAlttp_PalaceFileField(kGbaPalaceFieldRiddle);
  int basket = GbaAlttp_PalaceFileField(kGbaPalaceFieldBasket);
  if (riddle > kRiddleCount)
    return kStateDone;
  if (link_item_bug_net == 0)
    return kStateClosed;
  if (riddle == 0)
    return kStateOffer;
  if (basket <= kBasketEmpty)
    return kStateWaiting;
  if (basket - kBasketFirstCatch != riddle - 1)
    return kStateWrong;
  return riddle == kRiddleCount ? kStateLastRight : kStateRight;
}

static bool Asked(int k, uint16 text) {
  return (Sprite_ShowSolicitedMessage(k, text) & kTalkedBit) != 0;
}

static void EmptyBasket(void) {
  GbaAlttp_SetPalaceFileField(kGbaPalaceFieldBasket, kBasketEmpty);
}

static void Answer(int k, const uint8 *record) {
  if (choice_in_multiselect_box != 0) {
    Sprite_ShowMessageUnconditional(TextOf(record, kTextDeclined));
    sprite_ai_state[k] = kStateOffer;
    return;
  }
  Sprite_ShowMessageUnconditional(TextOf(record, kTextAccepted));
  sprite_ai_state[k] = kStateGiveBasket;
  flag_is_link_immobilized++;
}

static void GiveBasket(int k, const uint8 *record) {
  MemBlk picture = FindIndexInMemblk(GbaAlttpAsset(kGbaAssetLumberjack), kBasketEntry);
  if (!GbaAlttpHoldUpPicture(record[kBasketCarrierByte], picture))
    return;
  GbaAlttp_SetPalaceFileField(kGbaPalaceFieldRiddle, 1);
  EmptyBasket();
  flag_is_link_immobilized = 0;
  sprite_ai_state[k] = kStateExplain;
}

static void JudgeRight(int k, const uint8 *record) {
  int riddle = GbaAlttp_PalaceFileField(kGbaPalaceFieldRiddle);
  if (!Asked(k, TextOf(record, IsCarvingRiddle(record, riddle) ? kTextCarving : kTextRight)))
    return;
  GbaAlttp_SetPalaceFileField(kGbaPalaceFieldRiddle, riddle + 1);
  EmptyBasket();
  sprite_ai_state[k] = kStateAskRiddle;
}

static void JudgeLastRight(int k, const uint8 *record) {
  if (!Asked(k, TextOf(record, kTextLastRight)))
    return;
  GbaAlttp_SetPalaceFileFlag(kGbaPalaceFlagTechnique, true);
  GbaAlttp_SetPalaceFileField(kGbaPalaceFieldRiddle, GbaAlttp_PalaceFileField(kGbaPalaceFieldRiddle) + 1);
  EmptyBasket();
  sprite_ai_state[k] = kStateTeach;
}

static void Teach(int k, const uint8 *record) {
  if (!GbaAlttpHoldUpSword(record[kTechniqueCarrierByte], record + kTechniqueGraphics))
    return;
  flag_is_link_immobilized = 0;
  sprite_ai_state[k] = kStateLearned;
}

// Runs while the hold-up still stops everything else, at the frame the base game shows an
// item's text.
static void ShowLearned(int k, const uint8 *record) {
  if (submodule_index != 0 || !GbaAlttpHeldAtMessagePoint(record[kTechniqueCarrierByte]))
    return;
  sprite_ai_state[k] = kStateDone;
  dialogue_message_index = TextOf(record, kTextLearned);
  Main_ShowTextMessage();
}

static void Act(int k, const uint8 *record) {
  int riddle = GbaAlttp_PalaceFileField(kGbaPalaceFieldRiddle);
  switch (sprite_ai_state[k]) {
    case kStateClosed: Sprite_ShowSolicitedMessage(k, TextOf(record, kTextClosed)); break;
    case kStateOffer:
      if (Asked(k, TextOf(record, kTextOffer)))
        sprite_ai_state[k] = kStateAnswer;
      break;
    case kStateAnswer: Answer(k, record); break;
    case kStateGiveBasket: GiveBasket(k, record); break;
    case kStateExplain:
      Sprite_ShowMessageUnconditional(TextOf(record, kTextExplain));
      sprite_ai_state[k] = kStateAskRiddle;
      break;
    case kStateAskRiddle:
      Sprite_ShowMessageUnconditional(RiddleText(riddle));
      sprite_ai_state[k] = kStateWaiting;
      break;
    case kStateWaiting: Sprite_ShowSolicitedMessage(k, RiddleText(riddle)); break;
    case kStateWrong:
      if (Asked(k, TextOf(record, kTextWrong))) {
        EmptyBasket();
        sprite_ai_state[k] = kStateWaiting;
      }
      break;
    case kStateLastRight: JudgeLastRight(k, record); break;
    case kStateRight: JudgeRight(k, record); break;
    case kStateTeach: Teach(k, record); break;
    case kStateDone: Sprite_ShowSolicitedMessage(k, TextOf(record, kTextDone)); break;
  }
}

bool GbaAlttpLumberjackPrep(int k) {
  const uint8 *record = LumberjackHere();
  if (record == NULL)
    return false;
  GbaAlttpPersonPrep(k, record + kPropertyBytes, record[kNudgeByte]);
  LoadTiles();
  sprite_ai_state[k] = StartState();
  return true;
}

bool GbaAlttpLumberjackMain(int k) {
  const uint8 *record = LumberjackHere();
  if (record == NULL)
    return false;
  LoadTiles();
  GbaAlttpPersonDraw(k, record + kPartBytes, record[kPartCountByte]);
  GbaAlttpKeepHeldPicture(record[kBasketCarrierByte], FindIndexInMemblk(GbaAlttpAsset(kGbaAssetLumberjack), kBasketEntry));
  if (sprite_ai_state[k] == kStateLearned)
    ShowLearned(k, record);
  if (Sprite_ReturnIfInactive(k))
    return true;
  Sprite_BehaveAsBarrier(k);
  Act(k, record);
  return true;
}
